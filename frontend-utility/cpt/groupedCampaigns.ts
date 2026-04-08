import {writable} from 'svelte/store';
import type {
  ColDef,
  ICellRendererParams,
  IServerSideDatasource,
} from 'ag-grid-community';
import type {IGroupCellRendererParams} from 'ag-grid-enterprise';
import {buildCellRendererSelector} from 'Utility/agGridTable/buildCellRendererSelector';
import {
  fetchGroupedCampaignsWithErrorHandling,
  testTypes,
} from 'Utility/campaignPerformanceTracker';
import GroupHeaderRenderer from 'Components/deals/campaignPerformanceTracker/cellRenderers/GroupHeaderRenderer.svelte';
import {
  BENCHMARKABLE_METRICS,
  clearBenchmarkCache,
  getBenchmarkCellStyle,
  getBenchmarkColors,
} from './benchmarking';
import {
  investmentAmountCellRenderer,
  numericCellRenderer,
  percentageCellRenderer,
} from './metricCellRenderers';
import type {
  CampaignRowData,
  CompareCardMetricConfig,
  GroupedCampaignsFilters,
} from './types';
import CampaignNameCell from 'Components/deals/campaignPerformanceTracker/CampaignNameCell.svelte';
import {GroupStatuses} from './types';
import {FilterType} from 'Utility/agGridTable/tabFilters';
import type {
  FilterListItem,
  FilterOptions,
} from 'Utility/agGridTable/tabFilters';

export const compareCardMetrics: CompareCardMetricConfig[] = [
  {label: 'Spend', key: 'spend', type: 'currency'},
  {label: 'ROAS (Pixel)', key: 'funded_roas_pixel', type: 'percentage'},
  {label: 'ROAS (Tag)', key: 'funded_roas', type: 'percentage'},
  {label: 'CTR', key: 'ctr', type: 'percentage'},
  {label: 'CPC', key: 'cp_click', type: 'currency'},
  {label: 'CPM', key: 'cp_impressions', type: 'currency'},
  {label: 'Starts', key: 'starts', type: 'numeric'},
  {label: 'TOFU', key: 'tofu', type: 'numeric'},
  {label: 'Funded', key: 'funded', type: 'numeric'},
  {label: 'CP Start', key: 'cp_start', type: 'currency'},
  {label: 'CP TOFU', key: 'cp_tofu', type: 'currency'},
  {label: 'CP Funded', key: 'cp_funded', type: 'currency'},
];

export const groupActionsActiveStore = writable<number | null>(null);
// Bump this value to request a CPT table refresh (e.g., after archiving a group)
export const groupActionsRefreshStore = writable<number>(0);

export const tableTabMap = {
  active: GroupStatuses.ACTIVE,
  archived: GroupStatuses.ARCHIVED,
};

/**
 * Filter configuration for grouped campaigns table
 */
export const groupedCampaignsFilters: FilterListItem[] = [
  {
    value: 'test_type',
    label: 'Test Type',
    type: FilterType.STRING,
  },
  {
    value: 'platform',
    label: 'Platform',
    type: FilterType.STRING,
  },
];

/**
 * Filter options for grouped campaigns table
 */
export const groupedCampaignsFilterOptions: FilterOptions = {
  test_type: testTypes.map(({value, label}) => ({key: value, label})),
  platform: [],
};

export const groupEntityValueCellRenderer = (params: ICellRendererParams) => {
  return buildCellRendererSelector(params, CampaignNameCell, {
    name: params.data.group_entity_value,
    mediaUrl: params.data.creative_url,
    isWinner: params.node.parent.data.winner === params.data.campaign_group_id,
  });
};

export const minimalColumnDefs: ColDef[] = [
  {
    field: 'group_id',
    rowGroup: true,
    hide: true,
  },
  {
    field: 'group_entity_value',
    headerName: 'Campaign, Ad Set/Group, Ad Name',
    width: 350,
    flex: 0,
    type: 'leftAligned',
    cellRendererSelector: groupEntityValueCellRenderer,
  },
  {
    field: 'platform',
    headerName: 'Platform',
    type: 'leftAligned',
  },
  {
    field: 'spend',
    headerName: 'Spend',
    cellRendererSelector: investmentAmountCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'spend'),
    type: 'rightAligned',
  },
  {
    field: 'tofu_roas',
    headerName: 'TOFU ROAS',
    cellRendererSelector: percentageCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'tofu_roas'),
    type: 'rightAligned',
  },
  {
    field: 'funded_roas',
    headerName: 'Funded ROAS',
    cellRendererSelector: percentageCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'funded_roas'),
    type: 'rightAligned',
  },
  {
    field: 'funded_roas_pixel',
    headerName: 'Funded ROAS (Pixel)',
    cellRendererSelector: percentageCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'funded_roas_pixel'),
    type: 'rightAligned',
  },
  {
    field: 'funded',
    headerName: 'Total Funded',
    cellRendererSelector: numericCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'funded'),
    type: 'rightAligned',
  },
  {
    field: 'cp_click',
    headerName: 'CP Click',
    cellRendererSelector: investmentAmountCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'cp_click'),
    type: 'rightAligned',
  },
  {
    field: 'cp_start',
    headerName: 'CP Start',
    cellRendererSelector: investmentAmountCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'cp_start'),
    type: 'rightAligned',
  },
  {
    field: 'cp_tofu',
    headerName: 'CP TOFU',
    cellRendererSelector: investmentAmountCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'cp_tofu'),
    type: 'rightAligned',
  },
  {
    field: 'cp_funded',
    headerName: 'CP Funded',
    cellRendererSelector: investmentAmountCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'cp_funded'),
    type: 'rightAligned',
  },
  {
    field: 'cp_funded_pixel',
    headerName: 'CP Funded (Pixel)',
    cellRendererSelector: investmentAmountCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'cp_funded_pixel'),
    type: 'rightAligned',
  },
];

export const fullColumnDefs: ColDef[] = [
  ...minimalColumnDefs,
  {
    field: 'starts',
    headerName: 'Starts',
    cellRendererSelector: numericCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'starts'),
    type: 'rightAligned',
  },
  {
    field: 'tofu',
    headerName: 'TOFU',
    cellRendererSelector: numericCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'tofu'),
    type: 'rightAligned',
  },
  {
    field: 'tofu_usd',
    headerName: 'TOFU USD',
    cellRendererSelector: investmentAmountCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'tofu_usd'),
    type: 'rightAligned',
  },
  {
    field: 'funded_usd',
    headerName: 'Funded USD',
    cellRendererSelector: investmentAmountCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'funded_usd'),
    type: 'rightAligned',
  },
  {
    field: 'pixel_funded',
    headerName: 'Pixel Funded',
    cellRendererSelector: numericCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'pixel_funded'),
    type: 'rightAligned',
  },
  {
    field: 'pixel_funded_usd',
    headerName: 'Pixel Funded USD',
    cellRendererSelector: investmentAmountCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'pixel_funded_usd'),
    type: 'rightAligned',
  },
  {
    field: 'impressions',
    headerName: 'Impressions',
    cellRendererSelector: numericCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'impressions'),
    type: 'rightAligned',
  },
  {
    field: 'traffic',
    headerName: 'Traffic',
    cellRendererSelector: numericCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'traffic'),
    type: 'rightAligned',
  },
  {
    field: 'ctr',
    headerName: 'CTR',
    cellRendererSelector: percentageCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'ctr'),
    type: 'rightAligned',
  },
  {
    field: 'cp_impressions',
    headerName: 'CP Impressions',
    cellRendererSelector: investmentAmountCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'cp_impressions'),
    type: 'rightAligned',
  },
  {
    field: 'cr_starts',
    headerName: 'CR Starts',
    cellRendererSelector: percentageCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'cr_starts'),
    type: 'rightAligned',
  },
  {
    field: 'cr_tofu',
    headerName: 'CR TOFU',
    cellRendererSelector: percentageCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'cr_tofu'),
    type: 'rightAligned',
  },
  {
    field: 'cr_funded',
    headerName: 'CR Funded',
    cellRendererSelector: percentageCellRenderer,
    cellStyle: params => getBenchmarkCellStyle(params, 'cr_funded'),
    type: 'rightAligned',
  },
];

/**
 * Configuration for the auto group column
 * This column will display the group names and handle expand/collapse
 */
export const groupedCampaignsAutoGroupColumnDef: ColDef = {
  headerName: 'Group',
  minWidth: 400,
};

/**
 * Group row renderer params
 * Format: [Group_name • start_date – end_date • test_type]
 */
export const groupedCampaignsGroupRowRendererParams: IGroupCellRendererParams =
  {
    suppressCount: false,
    innerRendererSelector: params => {
      return buildCellRendererSelector(params, GroupHeaderRenderer, {
        groupId: Number.parseInt(params.data?.group_id),
        groupName: params.data?.group_name,
        testCategory: params.data?.test_category,
        startDate: params.data?.group_start_date,
        endDate: params.data?.group_end_date,
        testType: params.data?.test_type,
        status: params.data?.status,
        winner: params.data?.winner,
        hypothesis: params.data?.hypothesis ?? '',
      });
    },
  };

/**
 * Extracts sort field and direction from AG Grid sort model
 */
const extractSortParams = (
  sortModel: {colId: string; sort: 'asc' | 'desc'}[]
): {sortField?: string; sortDirection?: 'asc' | 'desc'} => {
  if (!sortModel || sortModel.length === 0) {
    return {};
  }
  const firstSort = sortModel[0];
  return {
    sortField: firstSort.colId,
    sortDirection: firstSort.sort,
  };
};

/**
 * List of all benchmarkable metric fields
 */
/**
 * Enriches campaign data with pre-calculated benchmark colors
 * @param campaigns - Array of campaign data from API
 * @returns Campaigns with _benchmarks object containing colors per metric
 */
const enrichCampaignsWithBenchmarks = (
  campaigns: CampaignRowData[]
): CampaignRowData[] => {
  if (campaigns.length === 0) {
    return campaigns;
  }

  // Get group ID from first campaign (all campaigns in array are from same group)
  const groupId = campaigns[0]?.group_id || null;

  // Calculate benchmarks for each metric (using cached version)
  // Loop 1: Calculate all metrics once (expensive operations - O(n log n) per metric)
  // We separate calculation from distribution for clarity and to ensure all calculations
  // happen before we start building the result objects.
  const metricBenchmarks = new Map<string, Map<string, string>>();

  BENCHMARKABLE_METRICS.forEach(metric => {
    const colors = getBenchmarkColors(groupId, campaigns, metric);
    metricBenchmarks.set(metric, colors);
  });

  // Add benchmarks to each campaign
  // Loop 2: Build _benchmarks object for each campaign (cheap lookups - O(1) per lookup)
  // We iterate through metrics again here, but this is just Map lookups, not recalculations.
  // This separation keeps the code readable: calculate once, then distribute.
  return campaigns.map(campaign => {
    const benchmarks: Record<string, string> = {};

    BENCHMARKABLE_METRICS.forEach(metric => {
      const colors = metricBenchmarks.get(metric);
      const color = colors?.get(campaign.campaign_group_id);
      if (color) {
        benchmarks[metric] = color;
      }
    });

    return {
      ...campaign,
      _benchmarks: benchmarks,
    };
  });
};

/**
 * Creates a datasource for the grouped campaigns table
 * Server-side row model data fetching - AG Grid calls getRows for each level:
 * - groupKeys: [] → fetch groups (+ virtual groupless entry added)
 * - groupKeys: [''] → fetch groupless campaigns
 * - groupKeys: ['3301'] → fetch campaigns for group 3301
 * @param filters - Required filters (dealId, date range, issuerId)
 */
export const createGroupedCampaignsDatasource = (
  filters: GroupedCampaignsFilters
): IServerSideDatasource => {
  // Clear benchmark cache when creating new datasource
  clearBenchmarkCache();

  return {
    getRows: params => {
      (async () => {
        try {
          const {groupKeys, sortModel} = params.request;
          const {sortField, sortDirection} = extractSortParams(sortModel);

          const response = await fetchGroupedCampaignsWithErrorHandling({
            ...filters,
            groupKeys,
            sortField,
            sortDirection,
          });

          // Enrich campaign data with benchmarks (only for non-root level)
          let rowData = response.rowData;
          if (groupKeys.length > 0) {
            // This is campaign data (leaf level), add benchmarks
            rowData = enrichCampaignsWithBenchmarks(
              rowData as CampaignRowData[]
            ) as typeof rowData;
          }

          params.success({
            rowData: rowData,
            rowCount: response.rowCount,
          });
        } catch (error) {
          console.error('[CPT Datasource] Error:', error);
          params.fail();
        }
      })();
    },
  };
};
