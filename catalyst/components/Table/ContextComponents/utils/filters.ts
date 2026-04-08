import type {Writable} from 'svelte/store';
import type {
  Filter,
  FilterValue,
  TextFilterValue,
  NumberFilterValue,
  DateFilterValue,
  TextFilter,
  NumberFilter,
  DateFilter,
} from './tableContext';
import type {AdvancedFilterModel} from 'ag-grid-community';

// Structured parsed filters organized by type (for server-side filtering)
export type ParsedFilters = {
  search?: string;
  text: Record<string, string[]>; // columnKey -> values[]
  number: Record<string, {min?: number; max?: number}>; // columnKey -> {min, max}
  date: Record<string, {start?: string; end?: string}>; // columnKey -> {start, end}
};

/**
 * Set a filter value in the filter values store
 */
export const setFilterValue = (
  filterValuesStore: Writable<Record<string, FilterValue>>,
  key: string,
  value: FilterValue
): void => {
  filterValuesStore.update(current => {
    if (value === null) {
      const {[key]: _removed, ...rest} = current;
      void _removed; // Intentionally unused
      return rest;
    }
    return {
      ...current,
      [key]: value,
    };
  });
};

/**
 * Remove all values for a specific filter column
 */
export const clearFilterColumn = (
  filterValuesStore: Writable<Record<string, FilterValue>>,
  key: string
): void => {
  filterValuesStore.update(current => {
    const {[key]: _removed, ...rest} = current;
    void _removed; // Intentionally unused
    return rest;
  });
};

/**
 * Result of synchronizing active filters with filter definitions
 */
type SyncActiveFiltersResult = {
  updatedFilters: Filter[];
  removedKeys: string[];
  hasChanges: boolean;
};

/**
 * Synchronize active filters with the current filter definitions.
 * Returns updated filters (with latest definitions), keys of filters
 * that were removed because they no longer exist in definitions, and
 * a flag indicating whether any changes were detected.
 */
export const syncActiveFiltersWithDefinitions = (
  activeFilters: Filter[],
  filterDefinitions: Filter[]
): SyncActiveFiltersResult => {
  const removedKeys: string[] = [];
  let hasChanges = false;

  const updatedFilters = activeFilters
    .map((activeFilter, index) => {
      const updatedDef = filterDefinitions.find(
        f => f.columnKey === activeFilter.columnKey
      );
      if (!updatedDef) {
        removedKeys.push(activeFilter.columnKey);
        hasChanges = true;
        return null;
      }
      // Check if the filter definition reference changed
      if (updatedDef !== activeFilters[index]) {
        hasChanges = true;
      }
      return updatedDef;
    })
    .filter((filter): filter is NonNullable<typeof filter> => filter !== null);

  return {updatedFilters, removedKeys, hasChanges};
};

/**
 * Convert FilterValue to string[] format for AG Grid compatibility
 */
export const filterValueToStringArray = (
  value: FilterValue,
  filterType: 'text' | 'number' | 'date'
): string[] => {
  if (value === null) return [];

  if (filterType === 'text') {
    return (value as TextFilterValue) || [];
  }

  if (filterType === 'number') {
    const numValue = value as NumberFilterValue;
    if (!numValue) return [];
    const min = numValue.min !== null ? String(numValue.min) : '';
    const max = numValue.max !== null ? String(numValue.max) : '';
    return [`${min},${max}`];
  }

  if (filterType === 'date') {
    const dateValue = value as DateFilterValue;
    if (!dateValue) return [];
    const start = dateValue.start ?? '';
    const end = dateValue.end ?? '';
    return [`${start},${end}`];
  }

  return [];
};

export interface BuildFilterModelOptions {
  searchTerm?: string;
  filterValues: Record<string, FilterValue>;
  filters: Filter[];
  includeSearch?: boolean;
}

export const buildFilterModel = (
  options: BuildFilterModelOptions
): AdvancedFilterModel => {
  const {
    searchTerm = '',
    filterValues = {},
    filters = [],
    includeSearch = true,
  } = options;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const conditions: any[] = [];

  // Add search condition if present and includeSearch is true
  if (searchTerm && includeSearch) {
    conditions.push({
      filterType: 'text',
      colId: 'search',
      type: 'contains',
      filter: searchTerm,
    });
  }

  // Add filter conditions
  for (const [key, value] of Object.entries(filterValues)) {
    if (value === null) continue;

    const filterDef = filters.find(f => f.columnKey === key);
    if (!filterDef) continue;

    if (filterDef.filterType === 'text') {
      const textValues = value as TextFilterValue;
      if (!textValues || textValues.length === 0) continue;

      if (textValues.length === 1) {
        conditions.push({
          filterType: 'text',
          colId: key,
          type: 'equals',
          filter: textValues[0],
        });
      } else {
        conditions.push({
          filterType: 'join',
          type: 'OR',
          conditions: textValues.map(v => ({
            filterType: 'text',
            colId: key,
            type: 'equals',
            filter: v,
          })),
        });
      }
    } else if (filterDef.filterType === 'number') {
      const numValue = value as NumberFilterValue;
      if (!numValue) continue;

      const min = numValue.min;
      const max = numValue.max;

      // Only add condition if at least one value is provided
      if (min !== null || max !== null) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const numberConditions: any[] = [];

        if (min !== null) {
          numberConditions.push({
            filterType: 'number',
            colId: key,
            type: 'greaterThanOrEqual',
            filter: min,
          });
        }

        if (max !== null) {
          numberConditions.push({
            filterType: 'number',
            colId: key,
            type: 'lessThanOrEqual',
            filter: max,
          });
        }

        if (numberConditions.length === 2) {
          conditions.push({
            filterType: 'join',
            type: 'AND',
            conditions: numberConditions,
          });
        } else {
          conditions.push(numberConditions[0]);
        }
      }
    } else if (filterDef.filterType === 'date') {
      const dateValue = value as DateFilterValue;
      if (!dateValue) continue;

      const start = dateValue.start;
      const end = dateValue.end;

      if (start !== null || end !== null) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const dateConditions: any[] = [];

        if (start !== null) {
          const startOfDay = `${start}T00:00:00`;
          dateConditions.push({
            filterType: 'dateTimeString',
            colId: key,
            type: 'greaterThanOrEqual',
            filter: startOfDay,
          });
        }

        if (end !== null) {
          const endOfDay = `${end}T23:59:59`;
          dateConditions.push({
            filterType: 'dateTimeString',
            colId: key,
            type: 'lessThanOrEqual',
            filter: endOfDay,
          });
        }

        if (dateConditions.length === 2) {
          conditions.push({
            filterType: 'join',
            type: 'AND',
            conditions: dateConditions,
          });
        } else {
          conditions.push(dateConditions[0]);
        }
      }
    }
  }

  if (conditions.length === 0) return null;
  if (conditions.length === 1) return conditions[0];

  return {
    filterType: 'join',
    type: 'AND',
    conditions,
  };
};

/**
 * Creates a filter parser function that uses filter definitions to dynamically parse
 * AdvancedFilterModel into structured ParsedFilters.
 *
 * This is the reverse of buildFilterModel - it extracts filter values from AG Grid's
 * AdvancedFilterModel format back into a structured format for API consumption.
 */
export const createFilterParser = (filterDefs: Filter[]) => {
  // Build sets of column keys by filter type for efficient lookup
  const textColumns = new Set(
    filterDefs.filter(f => f.filterType === 'text').map(f => f.columnKey)
  );
  const numberColumns = new Set(
    filterDefs.filter(f => f.filterType === 'number').map(f => f.columnKey)
  );
  const dateColumns = new Set(
    filterDefs.filter(f => f.filterType === 'date').map(f => f.columnKey)
  );

  return (
    filterModel: AdvancedFilterModel | null | undefined
  ): ParsedFilters => {
    const result: ParsedFilters = {
      text: {},
      number: {},
      date: {},
    };

    if (!filterModel) return result;

    const extractConditions = (model: AdvancedFilterModel) => {
      if (!model) return;

      // Handle array of conditions
      if (Array.isArray(model)) {
        for (const condition of model) extractConditions(condition);
        return;
      }

      // Handle join conditions (AND/OR)
      if (model.filterType === 'join') {
        for (const nested of model.conditions) extractConditions(nested);
        return;
      }

      // Handle text filters (including search)
      if (model.filterType === 'text') {
        const {colId, filter} = model;
        if (!colId || !filter) return;

        if (colId === 'search') {
          result.search = filter;
        } else if (textColumns.has(colId)) {
          result.text[colId] = result.text[colId] || [];
          if (result.text[colId].indexOf(filter) === -1) {
            result.text[colId].push(filter);
          }
        }
        return;
      }

      // Handle number filters
      if (model.filterType === 'number') {
        const {colId, filter, type} = model;
        if (!colId || filter === null || filter === undefined) return;
        if (type !== 'greaterThanOrEqual' && type !== 'lessThanOrEqual') return;
        if (!numberColumns.has(colId)) return;

        result.number[colId] = result.number[colId] || {};
        if (type === 'greaterThanOrEqual') {
          result.number[colId].min = filter;
        } else if (type === 'lessThanOrEqual') {
          result.number[colId].max = filter;
        }
        return;
      }

      // Handle date filters
      if (model.filterType === 'dateTimeString') {
        const {colId, filter, type} = model;
        if (!colId || !filter) return;
        if (type !== 'greaterThanOrEqual' && type !== 'lessThanOrEqual') return;
        if (!dateColumns.has(colId)) return;

        result.date[colId] = result.date[colId] || {};
        if (type === 'greaterThanOrEqual') {
          result.date[colId].start = filter;
        } else if (type === 'lessThanOrEqual') {
          result.date[colId].end = filter;
        }
      }
    };

    extractConditions(filterModel);
    return result;
  };
};

/**
 * Default API parameter name generators for each filter type.
 * Used when filter definitions don't specify custom API param names.
 */
const getDefaultTextApiParam = (columnKey: string): string =>
  `filter_${columnKey}`;
const getDefaultNumberApiParamMin = (columnKey: string): string =>
  `filter_${columnKey}_min`;
const getDefaultNumberApiParamMax = (columnKey: string): string =>
  `filter_${columnKey}_max`;
const getDefaultDateApiParamStart = (columnKey: string): string =>
  `filter_${columnKey}_start`;
const getDefaultDateApiParamEnd = (columnKey: string): string =>
  `filter_${columnKey}_end`;

/**
 * Core logic for building filter parameters from parsed filters.
 * Shared by both query params (GET) and request body (POST) builders.
 *
 * Uses explicit apiParam fields from filter definitions when available,
 * otherwise falls back to sensible defaults based on columnKey:
 * - Text: `filter_${columnKey}`
 * - Number: `filter_${columnKey}_min` / `filter_${columnKey}_max`
 * - Date: `filter_${columnKey}_start` / `filter_${columnKey}_end`
 *
 * @returns Plain object with filter parameter names and values
 */
function buildFilterParamsCore(
  parsedFilters: ParsedFilters,
  filterDefs: Filter[]
): Record<string, string | number> {
  const result: Record<string, string | number> = {};

  // Handle search separately (special case, always uses 'q')
  if (parsedFilters.search) {
    result.q = parsedFilters.search;
  }

  // Process each filter definition
  for (const filterDef of filterDefs) {
    const {columnKey, filterType} = filterDef;

    if (filterType === 'text') {
      const values = parsedFilters.text[columnKey];
      if (values?.length) {
        const apiParam =
          (filterDef as TextFilter).apiParam ||
          getDefaultTextApiParam(columnKey);
        result[apiParam] = values.join(',');
      }
    } else if (filterType === 'number') {
      const range = parsedFilters.number[columnKey];
      const numberDef = filterDef as NumberFilter;
      if (range?.min !== null && range?.min !== undefined) {
        const apiParamMin =
          numberDef.apiParamMin || getDefaultNumberApiParamMin(columnKey);
        result[apiParamMin] = range.min;
      }
      if (range?.max !== null && range?.max !== undefined) {
        const apiParamMax =
          numberDef.apiParamMax || getDefaultNumberApiParamMax(columnKey);
        result[apiParamMax] = range.max;
      }
    } else if (filterType === 'date') {
      const range = parsedFilters.date[columnKey];
      const dateDef = filterDef as DateFilter;
      if (range?.start) {
        const apiParamStart =
          dateDef.apiParamStart || getDefaultDateApiParamStart(columnKey);
        result[apiParamStart] = range.start;
      }
      if (range?.end) {
        const apiParamEnd =
          dateDef.apiParamEnd || getDefaultDateApiParamEnd(columnKey);
        result[apiParamEnd] = range.end;
      }
    }
  }

  return result;
}

/**
 * Builds filter parameters as a plain object for JSON request bodies.
 * Use this for POST requests where filters are sent in the request body.
 *
 * @param parsedFilters - Parsed filters from createFilterParser
 * @param filterDefs - Filter definitions array
 * @returns Plain object with filter parameter names and values (numbers preserved as numbers)
 */
export const buildApiFilterObject = (
  parsedFilters: ParsedFilters,
  filterDefs: Filter[]
): Record<string, string | number> => {
  return buildFilterParamsCore(parsedFilters, filterDefs);
};

/**
 * Builds API query parameters from parsed filters using filter definitions.
 * Use this for GET requests where filters are sent as URL query parameters.
 *
 * @param parsedFilters - Parsed filters from createFilterParser
 * @param filterDefs - Filter definitions array
 * @returns URLSearchParams for appending to URL
 */
export const buildApiQueryParams = (
  parsedFilters: ParsedFilters,
  filterDefs: Filter[]
): URLSearchParams => {
  const filterObj = buildFilterParamsCore(parsedFilters, filterDefs);
  const params = new URLSearchParams();

  Object.entries(filterObj).forEach(([key, value]) => {
    params.set(key, String(value));
  });

  return params;
};
