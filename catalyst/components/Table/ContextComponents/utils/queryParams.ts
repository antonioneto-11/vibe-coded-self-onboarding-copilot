import type {GridApi} from 'ag-grid-community';
import type {Writable} from 'svelte/store';
import type {Filter, FilterValue} from './tableContext';
import type {
  TextFilterValue,
  NumberFilterValue,
  DateFilterValue,
} from 'Catalyst/components/FilterBadgeV2';
export interface ParsedQueryParams {
  page: number;
  search: string;
  filterValues: Record<string, FilterValue>;
}

/**
 * Safely decode a URI component, returning the original value if decoding fails.
 * This prevents URIError from crashing the component on malformed URLs.
 */
const safeDecodeURIComponent = (value: string): string => {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

/**
 * Parse URL query params for table state
 */
export const parseQueryParams = (
  enabled: boolean,
  filterDefinitions: Filter[] = []
): ParsedQueryParams => {
  if (!enabled || typeof window === 'undefined') {
    return {page: 0, search: '', filterValues: {}};
  }

  const params = new URLSearchParams(window.location.search);
  const parsedPage = parseInt(params.get('page') || '0', 10);
  const page = Number.isNaN(parsedPage) || parsedPage < 0 ? 0 : parsedPage;
  const search = params.get('search') || '';
  const filterValues: Record<string, FilterValue> = {};

  // Parse filter params (format: filter_key=value)
  params.forEach((value, key) => {
    if (key.startsWith('filter_')) {
      const filterKey = key.replace('filter_', '');
      const filterDef = filterDefinitions.find(f => f.columnKey === filterKey);
      if (!filterDef) return;

      if (filterDef.filterType === 'text') {
        const textValues = value
          .split(',')
          .filter(v => v.length > 0)
          .map(v => safeDecodeURIComponent(v));
        filterValues[filterKey] = textValues.length > 0 ? textValues : null;
      } else if (filterDef.filterType === 'number') {
        const rangeValue = safeDecodeURIComponent(value);
        const [minStr, maxStr] = rangeValue.split(',');
        const parsedMin = minStr ? parseFloat(minStr) : null;
        const parsedMax = maxStr ? parseFloat(maxStr) : null;
        const min =
          parsedMin !== null && !Number.isNaN(parsedMin) ? parsedMin : null;
        const max =
          parsedMax !== null && !Number.isNaN(parsedMax) ? parsedMax : null;
        if (min !== null || max !== null) {
          filterValues[filterKey] = {min, max};
        }
      } else if (filterDef.filterType === 'date') {
        const rangeValue = decodeURIComponent(value);
        const [startStr, endStr] = rangeValue.split(',');
        const start = startStr || null;
        const end = endStr || null;
        if (start !== null || end !== null) {
          filterValues[filterKey] = {start, end};
        }
      }
    }
  });

  return {page, search, filterValues};
};

/**
 * Update URL query params from current table state
 */
export const updateQueryParams = (options: {
  enabled: boolean;
  pagination: boolean;
  gridApi: GridApi | null;
  searchTermStore: Writable<string>;
  filterValuesStore: Writable<Record<string, FilterValue>>;
  filterDefinitions: Filter[];
  replaceState: (url: string | URL) => void;
}): void => {
  const {
    enabled,
    pagination,
    gridApi,
    searchTermStore,
    filterValuesStore,
    filterDefinitions,
    replaceState,
  } = options;

  if (!enabled || typeof window === 'undefined') return;

  const params = new URLSearchParams();

  // Get current page
  if (gridApi && pagination) {
    const currentPage = gridApi.paginationGetCurrentPage();
    if (currentPage > 0) {
      params.set('page', String(currentPage));
    }
  }

  // Get current search term
  let currentSearch = '';
  searchTermStore.subscribe(v => (currentSearch = v))();
  if (currentSearch) {
    params.set('search', currentSearch);
  }

  // Get current filter values
  let currentFilterValues: Record<string, FilterValue> = {};
  filterValuesStore.subscribe(v => (currentFilterValues = v))();

  for (const [key, value] of Object.entries(currentFilterValues)) {
    if (value === null) continue;

    const filterDef = filterDefinitions.find(f => f.columnKey === key);
    if (!filterDef) continue;

    if (filterDef.filterType === 'text') {
      const textValues = value as TextFilterValue;
      if (textValues && textValues.length > 0) {
        params.set(
          `filter_${key}`,
          textValues.map(v => encodeURIComponent(v)).join(',')
        );
      }
    } else if (filterDef.filterType === 'number') {
      const numValue = value as NumberFilterValue;
      if (numValue && (numValue.min !== null || numValue.max !== null)) {
        const min = numValue.min !== null ? String(numValue.min) : '';
        const max = numValue.max !== null ? String(numValue.max) : '';
        params.set(`filter_${key}`, `${min},${max}`);
      }
    } else if (filterDef.filterType === 'date') {
      const dateValue = value as DateFilterValue;
      if (dateValue && (dateValue.start !== null || dateValue.end !== null)) {
        const start = dateValue.start ?? '';
        const end = dateValue.end ?? '';
        params.set(`filter_${key}`, `${start},${end}`);
      }
    }
  }

  // Update URL without reload
  const newUrl =
    params.toString().length > 0
      ? `${window.location.pathname}?${params.toString()}`
      : window.location.pathname;

  replaceState(newUrl);
};
