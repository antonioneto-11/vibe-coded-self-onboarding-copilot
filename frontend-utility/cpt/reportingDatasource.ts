import type {
  CellClassParams,
  ColDef,
  IServerSideDatasource,
  IServerSideGetRowsParams,
} from 'ag-grid-community';
import type {SavedReportConfig} from 'Store/deals/cpt/reportsStore';
import {ApiTarget} from 'Types/api';
import {uid} from 'uid';
import api from 'Utility/api';
import type {ReportingMetadata} from 'Utility/campaignPerformanceTracker';
import type {FilterGroup} from 'Utility/cpt/types';
import {
  BENCHMARKABLE_METRICS,
  benchmarkCache,
  clearBenchmarkCache,
  createCacheKey,
  getBenchmarkCellStyle,
  isBenchmarkableMetric,
  parseNumericValue,
  rankAndAssignColors,
} from './benchmarking';
import {getMetricCellRendererSelector} from './metricCellRenderers';

export interface ReportingFilterConfig {
  mandatory: {
    date: {preset?: string} | {start_date?: string; end_date?: string} | null;
    issuer_id: number;
  };
  filter_groups: {
    phase: FilterGroup['phase'];
    connector: FilterGroup['connector'];
    conditions: {
      field: string | null;
      operator: string | null;
      value: string | [string, string] | null;
    }[];
  }[];
  group_connector: string;
}

export interface ReportingAggregationConfig {
  dimension: string;
  columns: string[];
}

export interface ReportingSortConfig {
  sort_field?: string;
  sort_order?: string;
}

export interface ReportExecuteResponse {
  rows: Record<string, unknown>[];
  row_count: number;
}

/**
 * Calls the ad-hoc report execute endpoint.
 */
export const executeReport = async (
  dealId: string,
  filterConfig: ReportingFilterConfig,
  aggregationConfig: ReportingAggregationConfig,
  sortConfig: ReportingSortConfig
): Promise<ReportExecuteResponse> => {
  const url = `deals/${dealId}/marketing/cpt/reports/execute`;
  return api.postJson<ReportExecuteResponse>(ApiTarget.V1, url, {
    filter_config: filterConfig,
    aggregation_config: aggregationConfig,
    sort_config: sortConfig,
  });
};

/**
 * Type guard that narrows SavedReportConfig to confirm issuerId is present.
 * Needed because TypeScript does not narrow the whole object type
 * when checking a single property through control flow.
 */
export const hasIssuerId = (
  state: SavedReportConfig
): state is SavedReportConfig & {issuerId: number} => {
  return state.filterConfig.mandatory.issuerId !== null;
};

/**
 * Strips UI-only properties from filter groups so the payload matches the
 * backend's expected shape. Unapplied groups (isNew) are excluded entirely.
 */
export const serializeFilterGroups = (
  groups: FilterGroup[]
): ReportingFilterConfig['filter_groups'] =>
  groups
    .filter(g => !g.isNew)
    .map(g => ({
      phase: g.phase,
      connector: g.connector,
      conditions: g.conditions.map(c => ({
        field: c.field,
        operator: c.operator,
        value: c.value,
      })),
    }));

/**
 * Transforms reportingStore state into the backend's expected filter_config shape.
 */
export const buildFilterConfig = (
  state: SavedReportConfig & {issuerId: number}
): ReportingFilterConfig => {
  const date = state.filterConfig.mandatory.date ?? {preset: 'last_30_days'};

  return {
    mandatory: {
      date,
      issuer_id: state.filterConfig.mandatory.issuerId,
    },
    group_connector: state.filterConfig.groupConnector ?? 'AND',
    filter_groups: serializeFilterGroups(state.filterConfig.filterGroups),
  };
};

/**
 * Converts the backend's filter_groups payload back into FilterGroup[] for
 * use in the store when loading a saved report.
 */
export const deserializeFilterGroups = (
  groups: ReportingFilterConfig['filter_groups']
): FilterGroup[] =>
  groups.map(g => ({
    id: uid(),
    phase: g.phase,
    connector: g.connector,
    conditions: g.conditions.map(c => ({
      id: uid(),
      field: c.field,
      operator: c.operator,
      value: c.value,
    })),
    isNew: false,
    isDirty: false,
  }));

/**
 * Extracts sort field and direction from AG Grid sort model,
 * mapping to the backend's expected sort_config shape.
 */
const extractSortConfig = (
  sortModel: {colId: string; sort: string}[]
): ReportingSortConfig => {
  if (sortModel.length === 0) {
    return {};
  }
  const firstSort = sortModel[0];
  return {
    sort_field: firstSort.colId,
    sort_order: firstSort.sort.toUpperCase(),
  };
};

/**
 * Calculate benchmark colors for a specific metric across reporting rows.
 * Uses the dimension field value as the row identifier.
 *
 * @param rows - Flat array of report result rows
 * @param dimension - The dimension field name used as row identifier
 * @param metric - The metric field name to benchmark
 * @returns Map of dimension field value to background color (only for top 4 performers)
 */
export function calculateReportingBenchmarkColors(
  rows: Record<string, unknown>[],
  dimension: string,
  metric: string
): Map<string, string> {
  if (!isBenchmarkableMetric(metric)) {
    return new Map();
  }

  const entries = rows
    .map(row => ({
      id: String(row[dimension] ?? ''),
      value: parseNumericValue(row[metric]),
    }))
    .filter(
      (item): item is {id: string; value: number} =>
        item.value !== null && item.id !== ''
    );

  return rankAndAssignColors(entries, metric);
}

/**
 * Get or calculate benchmark colors for a metric across reporting rows (with caching).
 * Uses dimension as cache scope and dimension field value as row identifier.
 */
function getReportingBenchmarkColors(
  dimension: string,
  rows: Record<string, unknown>[],
  metric: string
): Map<string, string> {
  const rowEntries = rows.map(row => ({
    id: String(row[dimension] ?? ''),
    value: row[metric],
  }));

  const cacheKey = createCacheKey(dimension, rowEntries, metric);

  if (benchmarkCache.has(cacheKey)) {
    return benchmarkCache.get(cacheKey)!;
  }

  const colors = calculateReportingBenchmarkColors(rows, dimension, metric);
  benchmarkCache.set(cacheKey, colors);

  return colors;
}

/**
 * Enriches reporting rows with pre-calculated benchmark colors.
 * Adds a `_benchmarks` property to each row mapping metric field names to background colors.
 *
 * @param rows - Flat array of report result rows
 * @param dimension - The dimension field name used as row identifier
 */
const enrichReportingRowsWithBenchmarks = (
  rows: Record<string, unknown>[],
  dimension: string
): Record<string, unknown>[] => {
  if (rows.length === 0) {
    return rows;
  }

  // Loop 1: Calculate all metrics once
  const metricBenchmarks = new Map<string, Map<string, string>>();
  BENCHMARKABLE_METRICS.forEach(metric => {
    const colors = getReportingBenchmarkColors(dimension, rows, metric);
    metricBenchmarks.set(metric, colors);
  });

  // Loop 2: Build _benchmarks object for each row
  return rows.map(row => {
    const rowId = String(row[dimension] ?? '');
    const benchmarks: Record<string, string> = {};

    BENCHMARKABLE_METRICS.forEach(metric => {
      const color = metricBenchmarks.get(metric)?.get(rowId);
      if (color) {
        benchmarks[metric] = color;
      }
    });

    return {...row, _benchmarks: benchmarks};
  });
};

/**
 * Creates an SSRM datasource that serves pre-loaded rows without making API calls.
 * Used for initial hydration when a saved report is loaded — the execute response
 * already contains the rows, so we avoid a redundant fetch.
 *
 * Benchmark enrichment is applied here so the colour-coding is consistent
 * with the live datasource path.
 */
export const createPreloadedDatasource = (
  rows: Record<string, unknown>[],
  rowCount: number,
  dimension: string
): IServerSideDatasource => {
  const enrichedRows = enrichReportingRowsWithBenchmarks(rows, dimension);
  return {
    getRows: (params: IServerSideGetRowsParams) => {
      params.success({rowData: enrichedRows, rowCount});
    },
  };
};

/**
 * Creates an SSRM datasource for the Reporting tab.
 * Flat (no group keys) — AG Grid calls getRows with sort params,
 * the backend returns the full aggregated result set.
 *
 * The datasource is inert until assigned to the grid by the Apply handler.
 * Store changes alone do NOT trigger getRows.
 *
 * @param dealId - The deal ID for the API call
 * @param filterConfig - Filter configuration for the report
 * @param aggregationConfig - Aggregation configuration (dimension + columns)
 */
export const createReportingDatasource = (
  dealId: string,
  filterConfig: ReportingFilterConfig,
  aggregationConfig: ReportingAggregationConfig
): IServerSideDatasource => {
  clearBenchmarkCache();

  return {
    getRows: async (params: IServerSideGetRowsParams) => {
      try {
        const sortConfig = extractSortConfig(params.request.sortModel);

        const response = await executeReport(
          dealId,
          filterConfig,
          aggregationConfig,
          sortConfig
        );

        const enrichedRows = enrichReportingRowsWithBenchmarks(
          response.rows,
          aggregationConfig.dimension
        );

        params.success({
          rowData: enrichedRows,
          rowCount: response.row_count,
        });
      } catch (error) {
        console.error('[Reporting Datasource] Error:', error);
        params.fail();
      }
    },
  };
};

/**
 * Builds AG Grid column definitions dynamically from the selected
 * dimension and metric columns, using metadata for human-readable labels.
 *
 * When `sortConfig` is provided the matching column gets `sort` set directly
 * on its ColDef so AG Grid renders the sort indicator on first paint —
 * without relying on `initialState` which can be reset by later
 * `setGridOption('columnDefs', …)` calls.
 *
 * @param dimension - The groupable dimension field name
 * @param columns - Array of metric column field names
 * @param metadata - Reporting metadata containing label registries
 * @param sortConfig - Optional sort to embed in the matching column definition
 */
export const buildColumnDefs = (
  dimension: string,
  columns: string[],
  metadata: ReportingMetadata,
  sortConfig?: {sort_field?: string; sort_order?: string} | null
): ColDef[] => {
  const sortField = sortConfig?.sort_field ?? null;
  const sortDir =
    (sortConfig?.sort_order?.toLowerCase() as ColDef['sort']) ?? undefined;

  const dimensionLabel =
    metadata.groupable_dimensions.find(d => d.field === dimension)?.label ??
    dimension;

  const dimCol: ColDef = {
    field: dimension,
    headerName: dimensionLabel,
    sortable: true,
    flex: 2,
    ...(sortField === dimension && sortDir ? {sort: sortDir} : {}),
  };

  const metricCols: ColDef[] = columns.map(col => {
    const cellRendererSelector = getMetricCellRendererSelector(col);

    return {
      field: col,
      headerName:
        metadata.available_columns.find(m => m.field === col)?.label ?? col,
      sortable: true,
      flex: 1,
      type: 'rightAligned',
      cellStyle: (params: CellClassParams) =>
        getBenchmarkCellStyle(params, col),
      ...(cellRendererSelector ? {cellRendererSelector} : {}),
      ...(sortField === col && sortDir ? {sort: sortDir} : {}),
    };
  });

  return [dimCol, ...metricCols];
};
