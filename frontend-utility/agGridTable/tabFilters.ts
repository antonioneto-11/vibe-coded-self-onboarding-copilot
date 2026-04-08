import {writable} from 'svelte/store';
import type {TabItem} from './types';

export type TabFilters = {
  [tabName: string]: TableFilter[];
};

export enum AvailableConnectors {
  AND = 'AND',
  OR = 'OR',
}

export enum FilterType {
  STRING = 'string',
  NUMBER = 'number',
  JSON_ARRAY = 'json_array',
}

export type Condition = {
  condition: string;
  value: string;
};

export type TableFilter = {
  filter: FilterListItem;
  connector: AvailableConnectors;
  conditions: Condition[];
};

export type FilterListItem = {
  label: string;
  value: string;
  type: FilterType;
};

export type FilterOptions = {
  [key: string]: string[] | {key: string; label: string}[];
};

export const filterOptionsStore = writable<FilterOptions>({});

const createEmptyTabFilters = (tabItems: TabItem[]): TabFilters => {
  return tabItems.reduce((acc: TabFilters, item) => {
    acc[item.value] = [];
    return acc;
  }, {} as TabFilters);
};

const updateTabFilters = (
  filters: TabFilters,
  tabName: string,
  newFilters: TableFilter[]
): TabFilters => ({...filters, [tabName]: newFilters});

const updateFilterConditions = (
  tableFilter: TableFilter,
  newConditions: Condition[]
): TableFilter => ({...tableFilter, conditions: newConditions});

const updateTabFiltersWithOperation = (
  filters: TabFilters,
  tabName: string,
  operation: (currentFilters: TableFilter[]) => TableFilter[]
): TabFilters => {
  const currentFilters = filters[tabName] || [];
  const updatedFilters = operation(currentFilters);
  return updateTabFilters(filters, tabName, updatedFilters);
};

const updateFilterConditionsForTab = (
  filters: TabFilters,
  tabName: string,
  filterValue: string,
  conditionOperation: (conditions: Condition[]) => Condition[]
): TabFilters => {
  return updateTabFiltersWithOperation(filters, tabName, currentFilters =>
    currentFilters.map(tableFilter => {
      if (tableFilter.filter.value !== filterValue) {
        return tableFilter;
      }
      return updateFilterConditions(
        tableFilter,
        conditionOperation(tableFilter.conditions)
      );
    })
  );
};

export const createTableFiltersStore = () => {
  const filters = writable<TabFilters>({});
  const {subscribe, set, update} = filters;

  return {
    init: (tabItems: TabItem[]) => {
      set(createEmptyTabFilters(tabItems));
    },
    addFilter: (tabName: string, filter: TableFilter) => {
      update((filters: TabFilters) =>
        updateTabFiltersWithOperation(filters, tabName, currentFilters => [
          ...currentFilters,
          filter,
        ])
      );
    },
    removeFilter: (tabName: string, value: string) => {
      update((filters: TabFilters) =>
        updateTabFiltersWithOperation(filters, tabName, currentFilters =>
          currentFilters.filter(f => f.filter.value !== value)
        )
      );
    },
    addCondition: (
      tabName: string,
      item: {
        filter: string;
        condition: string;
        value: string;
      }
    ) => {
      update((filters: TabFilters) =>
        updateFilterConditionsForTab(
          filters,
          tabName,
          item.filter,
          conditions => [
            ...conditions,
            {condition: item.condition, value: item.value},
          ]
        )
      );
    },
    removeCondition: (
      tabName: string,
      item: {filter: string; value: string}
    ) => {
      update((filters: TabFilters) =>
        updateFilterConditionsForTab(
          filters,
          tabName,
          item.filter,
          conditions =>
            conditions.filter(condition => condition.value !== item.value)
        )
      );
    },
    clearFilters: (tabName: string) => {
      update((filters: TabFilters) => updateTabFilters(filters, tabName, []));
    },
    subscribe,
    set,
  };
};

export const tableFiltersStore = createTableFiltersStore();
