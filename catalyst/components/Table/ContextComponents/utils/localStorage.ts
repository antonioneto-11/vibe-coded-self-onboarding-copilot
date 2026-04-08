import {type Writable, get} from 'svelte/store';
import type {FilterValue, Filter} from './tableContext';

/**
 * Update localStorage from current table state
 */
export const updateLocalStorage = (options: {
  searchTermStore: Writable<string>;
  filterValuesStore: Writable<Record<string, FilterValue>>;
  localStorageContextKey: string;
}): void => {
  const {searchTermStore, filterValuesStore, localStorageContextKey} = options;

  if (!localStorageContextKey || typeof window === 'undefined') return;

  // Get current search term
  const currentSearch = get(searchTermStore);

  // Get current filter values
  const currentFilterValues: Record<string, FilterValue> =
    get(filterValuesStore);

  try {
    window.localStorage.setItem(
      `table-options-cache.${localStorageContextKey}`,
      JSON.stringify({
        timestamp: Date.now(),
        search: currentSearch,
        filterValues: currentFilterValues,
      })
    );
  } catch (e) {
    console.error('Failed to update table state in localStorage', e);
  }
};

export interface ParsedLocalStorage {
  search: string;
  filterValues: Record<string, FilterValue>;
}

/**
 * Read table state from localStorage
 */
export const parseLocalStorage = (options: {
  localStorageContextKey: string;
  filterDefinitions?: Filter[];
}): ParsedLocalStorage => {
  const {localStorageContextKey, filterDefinitions} = options;

  if (!localStorageContextKey || typeof window === 'undefined') {
    return {search: '', filterValues: {}};
  }

  try {
    const key = `table-options-cache.${localStorageContextKey}`;
    const item = window.localStorage.getItem(key);

    if (!item) return {search: '', filterValues: {}};

    const state = JSON.parse(item);

    if (!state) return {search: '', filterValues: {}};

    const rawFilterValues = state.filterValues ?? {};
    let filterValues = rawFilterValues;

    if (filterDefinitions) {
      const validKeys = new Set(filterDefinitions.map(f => f.columnKey));
      filterValues = Object.keys(rawFilterValues)
        .filter(key => validKeys.has(key))
        .reduce(
          (obj, key) => {
            obj[key] = rawFilterValues[key];
            return obj;
          },
          {} as Record<string, FilterValue>
        );
    }

    return {
      search: state.search ?? '',
      filterValues,
    };
  } catch (e) {
    console.error('Failed to parse table state from localStorage', e);
    return {search: '', filterValues: {}};
  }
};
