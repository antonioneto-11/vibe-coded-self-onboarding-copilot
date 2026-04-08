import {writable} from 'svelte/store';
import type {Sorting} from 'Types/agGridTable';
import type {TableFilter} from 'Utility/agGridTable/tabFilters';
import type {TabItem} from 'Utility/agGridTable/types';

const baseDefaultTabContext = (): TabContext => ({
  sorting: null,
  page: 1,
  perPage: 25,
  searchText: '',
});

export type TableTabs = {
  [name: string]: TabContext;
};

export type TabContext = {
  sorting: Sorting;
  page: number;
  perPage: number;
  searchText?: string;
  filters?: TableFilter[];
};

const createTabContextStore = () => {
  const tabs = writable<TableTabs>({});

  const {subscribe, set, update} = tabs;

  return {
    init: (tabItems: TabItem[]) => {
      set(
        tabItems.reduce((acc, item) => {
          acc[item.value] = {
            ...baseDefaultTabContext(),
            ...item.initialContext,
          };
          return acc;
        }, {})
      );
    },
    subscribe,
    set,
    setSorting: (tabName: string, sorting: Sorting) => {
      update(tabs => {
        tabs[tabName].sorting = sorting;
        return tabs;
      });
    },
    setPage: (tabName: string, page: number) => {
      update(tabs => {
        tabs[tabName].page = page;
        return tabs;
      });
    },
    setSearchText: (tabName: string, searchText: string) => {
      update(tabs => {
        tabs[tabName].searchText = searchText;
        return tabs;
      });
    },
  };
};

export const tabContextStore = createTabContextStore();
