<script lang="ts">
  import type {ColDef} from 'ag-grid-community';
  import Pagination from 'Catalyst/components/Pagination/Pagination.svelte';
  import {SearchInput} from 'Catalyst/components/SearchInput';
  import Table from 'Catalyst/components/Table/Table.svelte';
  import FilterRow from 'Components/AgGridTable/FilterRow.svelte';
  import Tabs from 'Components/AgGridTable/Tabs.svelte';
  import type {DebouncedFunc} from 'lodash';
  import {debounce, snakeCase} from 'lodash';
  import {createEventDispatcher} from 'svelte';
  import {tabContextStore} from 'Utility/agGridTable/tabContext';
  import type {
    FilterListItem,
    FilterOptions,
  } from 'Utility/agGridTable/tabFilters';
  import {tableFiltersStore} from 'Utility/agGridTable/tabFilters';
  import type {
    ColumnDefsFn,
    RowDataFn,
    SummaryFooterFn,
    TabItem as TabItemType,
    UpdateColumnDefsFn,
  } from 'Utility/agGridTable/types';
  import {setQuery} from 'Utility/query';

  export let rowDataFn: RowDataFn;
  export let columnDefsFn: ColumnDefsFn;
  export let summaryFooterFn: SummaryFooterFn;
  export let updateColumnDefsFn: UpdateColumnDefsFn | null = null;
  export let tabItems: TabItemType[];
  export let disableRowSelection: boolean = false;
  export let multiRowSelection: boolean = false;
  export let filters: FilterListItem[] = [];
  export let filterOptions: FilterOptions = {};
  export let hasActions: boolean = false;

  export let debounceMilliseconds: number = 500;
  export let debounceSearch: boolean = true;
  export let displaySearchInput: boolean = false;
  export let searchPlaceholder: string = undefined;

  const filtersStore = tableFiltersStore;
  export let searchableFilter: boolean = false;

  let columnDefs: ColDef[] = [];
  let currentTab = tabItems[0];

  tabContextStore.init(tabItems);
  tableFiltersStore.init(tabItems);

  const dispatch = createEventDispatcher();

  const handlePageClick = (event: CustomEvent) => {
    tabContextStore.setPage(currentTab.value, event.detail.page);
  };

  const setSearchText = (searchText: string): void => {
    tabContextStore.setSearchText(currentTab.value, searchText);
  };

  const debouncedSetSearchText =
    debounceSearch && debounceMilliseconds > 0
      ? debounce(setSearchText, debounceMilliseconds)
      : setSearchText;

  const clearSearch = (): void => {
    if (debounceSearch && debounceMilliseconds > 0) {
      (debouncedSetSearchText as DebouncedFunc<typeof setSearchText>).cancel();
    }

    tabContextStore.setSearchText(currentTab.value, '');
  };

  const handleSearch = (event: Event) => {
    const searchText = (event.target as HTMLInputElement).value;
    debouncedSetSearchText(searchText);
  };

  const handleSortChanged = (event: CustomEvent) => {
    const sortOrder = event.detail.sort;
    const newSorting = sortOrder
      ? {
          field: snakeCase(event.detail.colDef.field),
          order: sortOrder,
        }
      : null;

    const currentSorting = $tabContextStore[currentTab.value].sorting;

    if (
      currentSorting?.field === newSorting?.field &&
      currentSorting?.order === newSorting?.order
    ) {
      return;
    }

    tabContextStore.setSorting(currentTab.value, newSorting);
    tabContextStore.setPage(currentTab.value, 1);
  };

  const handleCellClicked = (event: CustomEvent) => {
    dispatch('cellClicked', {...event.detail, currentTab});
  };

  $: currentTabContext = $tabContextStore[currentTab.value];
  $: paginationParams = {
    page: currentTabContext.page,
    perPage: currentTabContext.perPage,
  };

  $: tableParams = {
    ...paginationParams,
    ...sortingParams,
    searchText: currentTabContext.searchText,
    filters: currentTabContext.filters,
  };

  $: sortingParams = currentTabContext.sorting?.order
    ? {
        sortField: currentTabContext.sorting.field,
        sortOrder: currentTabContext.sorting.order,
      }
    : {};
  $: columnDefsQuery = setQuery(['columnDefs'], () => columnDefsFn());
  $: tableDataQuery = setQuery(
    ['tableData', currentTab.value, currentTabContext],
    () => rowDataFn(tableParams, currentTab.value)
  );
  $: summaryFooterQuery = setQuery(
    ['summaryFooter', currentTab.value, currentTabContext],
    () => summaryFooterFn(tableParams, currentTab.value)
  );

  $: if ($columnDefsQuery.data) {
    const column = $columnDefsQuery.data[`${currentTab.value}Columns`];
    if (updateColumnDefsFn) {
      columnDefs = updateColumnDefsFn(column);
    } else {
      columnDefs = column;
    }
  }

  $: rowData = $tableDataQuery.data?.rows || [];
  $: rowsCount = $tableDataQuery.data?.rowsCount || 0;
  $: summaryFooter = $summaryFooterQuery.data;
  $: pagesCount = Math.ceil(
    (rowsCount || currentTabContext.perPage) / currentTabContext.perPage
  );

  $: showAddFilterButton = filters.length > 0;

  $: currentTabContext.filters = $tableFiltersStore[currentTab.value];
</script>

<div class="flex flex-col h-full">
  <div class="flex flex-col md:flex-row md:justify-between md:items-center">
    {#if tabItems.length > 1}
      <div class="flex-none">
        <Tabs {tabItems} bind:currentTab />
      </div>
    {/if}
    <div
      class="flex items-center justify-between {tabItems.length > 1
        ? ''
        : 'w-full'}"
    >
      {#if displaySearchInput}
        <div class="flex flex-row gap-2 justify-start flex-none">
          <SearchInput
            id="ag-grid-search"
            placeholder={searchPlaceholder}
            value={currentTabContext.searchText}
            on:input={handleSearch}
            class="max-w-60"
            on:clear={clearSearch}
          />
        </div>
      {/if}
      {#if hasActions}
        <div data-testid="actions-slot" class="flex-none ml-auto">
          <slot name="actions" />
        </div>
      {/if}
    </div>
  </div>
  <div
    class={`flex flex-col gap-4 md:flex-row my-4 justify-start md:justify-${
      showAddFilterButton ? 'between' : 'end'
    }`}
  >
    {#if showAddFilterButton}
      <FilterRow
        {filters}
        bind:filterOptions
        bind:currentTab
        {filtersStore}
        searchable={searchableFilter}
      />
    {/if}
    <Pagination
      {pagesCount}
      currentPage={currentTabContext.page}
      on:change={handlePageClick}
    />
  </div>
  <div class="flex flex-row flex-1">
    <Table
      {rowData}
      {columnDefs}
      {summaryFooter}
      on:sortChanged={handleSortChanged}
      on:cellClicked={handleCellClicked}
      currentSorting={currentTabContext.sorting}
      {disableRowSelection}
      {multiRowSelection}
    />
  </div>
</div>
