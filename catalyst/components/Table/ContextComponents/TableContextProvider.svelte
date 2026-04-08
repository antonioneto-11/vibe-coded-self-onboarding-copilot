<script lang="ts">
  import type {
    CellClickedEvent,
    ColDef,
    GridApi,
    GridOptions,
    GridState,
    Column,
    IServerSideDatasource,
    RowSelectedEvent,
    RowClickedEvent,
    SortChangedEvent,
    SelectionChangedEvent,
  } from 'ag-grid-community';
  import {
    AllCommunityModule,
    GridStateModule,
    ModuleRegistry,
    TooltipModule,
  } from 'ag-grid-community';
  import type {IGroupCellRendererParams} from 'ag-grid-enterprise';
  import {
    AdvancedFilterModule,
    RowGroupingModule,
    ServerSideRowModelApiModule,
    ServerSideRowModelModule,
  } from 'ag-grid-enterprise';
  import {writable, derived, get} from 'svelte/store';
  import {
    createClientSideGridOptions,
    createServerSideGridOptions,
  } from 'Utility/agGridTable/gridOptions';
  import type {ServerSideTableConfig} from 'Utility/agGridTable/serverSideConfig';
  import {createServerSideConfig} from 'Utility/agGridTable/serverSideConfig';
  import type {RowData} from 'Utility/agGridTable/types';
  import {table} from '..';
  import {
    setTableContext,
    type Filter,
    type FilterValue,
    type TableContext,
    type TableCssClasses,
    type TableProps,
  } from './utils/tableContext';
  import {
    setFilterValue as setFilterValueUtil,
    clearFilterColumn as clearFilterColumnUtil,
    syncActiveFiltersWithDefinitions,
    buildFilterModel,
  } from './utils/filters';
  import {updateLocalStorage as updateLocalStorageUtil} from './utils/localStorage';
  import {updateQueryParams as updateQueryParamsUtil} from './utils/queryParams';
  import {getNavigationContext} from 'Catalyst/components/CatalystApp/navigationContext';
  import {getPersistedOptions} from './utils/persistance';

  export let rowData: RowData[] | undefined = undefined;
  export let datasource: IServerSideDatasource | undefined = undefined;
  export let serverSideConfig: ServerSideTableConfig | undefined = undefined;
  export let enableRowGrouping: boolean = false;
  export let groupDisplayType:
    | 'singleColumn'
    | 'multipleColumns'
    | 'groupRows'
    | 'custom' = 'groupRows';
  export let autoGroupColumnDef: ColDef | undefined = undefined;
  export let groupRowRendererParams: IGroupCellRendererParams | undefined =
    undefined;
  export let isServerSideGroupOpenByDefault: // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ((params: any) => boolean) | undefined = undefined;
  export let columnDefs: ColDef[];
  export let disableRowSelection: boolean = false;
  export let multiRowSelection: boolean = false;
  export let selectionColumnDef: ColDef | undefined = undefined;
  export let summaryFooter: RowData | null = null;
  export let pagination: boolean = false;
  export let paginationPageSize: number = 25;
  export let filterDefinitions: Filter[] = [];
  export let enableQueryParams: boolean = false;
  export let localStorageContextKey: string | null = null;
  export let disableSelectionOnRowClick: boolean = false;
  export let rowHeight: 'auto' | number | undefined = 'auto';

  type RowSelectedHandler = (event: RowSelectedEvent) => void;
  type SelectionChangedHandler = (event: SelectionChangedEvent) => void;
  type SortChangedHandler = (column: Column) => void;
  type CellClickedHandler = (event: CellClickedEvent) => void;
  type RowClickedHandler = (event: RowClickedEvent) => void;
  type GetRowIdHandler = (params: {data: RowData}) => string;

  export let onRowSelected: RowSelectedHandler | undefined = undefined;
  export let onSelectionChanged: SelectionChangedHandler | undefined =
    undefined;
  export let onSortChanged: SortChangedHandler | undefined = undefined;
  export let onCellClicked: CellClickedHandler | undefined = undefined;
  export let onRowClicked: RowClickedHandler | undefined = undefined;
  export let getRowId: GetRowIdHandler | undefined = undefined;

  const isServerSide = datasource !== undefined;

  const {initialFilterValues, initialSearchTerm, initialPage} =
    getPersistedOptions({
      enableQueryParams,
      filterDefinitions,
      localStorageContextKey,
    });

  // For client-side tables, search is handled via quickFilterText, not the filter model
  const initialFilterModel = buildFilterModel({
    searchTerm: initialSearchTerm,
    filterValues: initialFilterValues,
    filters: filterDefinitions,
    includeSearch: isServerSide,
  });

  const initialState: GridState = {
    ...($$props.initialState || {}),
    ...(pagination && {
      pagination: {
        page: enableQueryParams
          ? initialPage
          : $$props.initialState?.pagination?.page || 0,
        pageSize: paginationPageSize,
      },
    }),
    ...(initialFilterModel && {
      filter: {
        advancedFilterModel: initialFilterModel,
      },
    }),
  };

  // Styling classes
  const {
    cell,
    row,
    rowClickable,
    groupRow,
    footerRow,
    footerCell,
    headerCell,
    icon,
  } = table();

  const cssClasses: TableCssClasses = {
    headerCell: headerCell(),
    cell: cell(),
    footerCell: footerCell(),
    row: row(),
    rowClickable: rowClickable(),
    groupRow: groupRow(),
    footerRow: footerRow(),
    icon: icon(),
  };

  // Register AG Grid modules
  ModuleRegistry.registerModules([
    AllCommunityModule,
    TooltipModule,
    GridStateModule,
    AdvancedFilterModule,
    ...(isServerSide
      ? [
          ServerSideRowModelModule,
          ServerSideRowModelApiModule,
          RowGroupingModule,
        ]
      : []),
  ]);

  // Stores
  const gridApiStore = writable<GridApi | null>(null);
  const filterDefinitionsStore = writable<Filter[]>(filterDefinitions);
  const initialActiveFilters = filterDefinitions.filter(
    f =>
      initialFilterValues[f.columnKey] !== null &&
      initialFilterValues[f.columnKey] !== undefined
  );
  const activeFiltersStore = writable<Filter[]>(initialActiveFilters);
  const filterValuesStore =
    writable<Record<string, FilterValue>>(initialFilterValues);
  const searchTermStore = writable<string>(initialSearchTerm);
  const selectedIdsStore = writable<string[]>([]);
  const isSelectAllActiveStore = writable<boolean>(false);
  const excludedIdsStore = writable<string[]>([]);

  // Derived store that indicates if any filter has an actual value set or search term is present
  const hasActiveFiltersStore = derived(
    [filterValuesStore, searchTermStore],
    ([$filterValues, $searchTerm]) =>
      Object.values($filterValues).some(v => v !== null) ||
      $searchTerm.length > 0
  );

  const {replaceState} = getNavigationContext();

  const updateQueryParams = () => {
    updateQueryParamsUtil({
      enabled: enableQueryParams,
      pagination,
      gridApi: getGridApi(),
      searchTermStore,
      filterValuesStore,
      filterDefinitions: $filterDefinitionsStore,
      replaceState,
    });
  };

  const updateLocalStorage = () => {
    updateLocalStorageUtil({
      searchTermStore,
      filterValuesStore,
      localStorageContextKey,
    });
  };

  // Event handlers
  const handleRowSelected = (event: RowSelectedEvent) => {
    if (disableRowSelection) {
      event.node.setSelected(false);
    }
    onRowSelected?.(event);
  };

  const handleSelectionChanged = (event: SelectionChangedEvent) => {
    const api = event.api;

    // Check if select-all is active (for server-side row model)
    if (isServerSide) {
      const selectionState = api.getServerSideSelectionState();
      const selectAllActive = !!(
        selectionState &&
        'selectAll' in selectionState &&
        selectionState.selectAll
      );
      const toggledNodes = selectionState?.toggledNodes || [];

      isSelectAllActiveStore.set(selectAllActive);

      if (selectAllActive) {
        selectedIdsStore.set([]);
        excludedIdsStore.set(toggledNodes as string[]);

        onSelectionChanged?.(event);
      } else {
        excludedIdsStore.set([]);
        selectedIdsStore.set(toggledNodes as string[]);

        onSelectionChanged?.(event);
      }
    } else {
      const selectedNodes = api.getSelectedNodes();
      selectedIdsStore.set(selectedNodes.map(node => node.id));
      onSelectionChanged?.(event);
    }
  };

  const handleSortChanged = (event: SortChangedEvent) => {
    event.columns.forEach(column => {
      onSortChanged?.(column);
    });
  };

  const handleCellClicked = (event: CellClickedEvent) => {
    onCellClicked?.(event);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleRowClicked = (event: any) => {
    if (event.node.rowPinned) return;
    onRowClicked?.(event);
  };

  const onGridReadyHandler = () => {
    updateColumnDefs();

    if (isServerSide) {
      updateDatasource();
    } else {
      updateGridData();
      updateSummaryFooter();

      // For client-side tables, apply initial quick filter if there's a search term
      if (initialSearchTerm) {
        const gridApi = getGridApi();
        if (gridApi) {
          gridApi.setGridOption('quickFilterText', initialSearchTerm);
        }
      }
    }

    if (enableQueryParams && pagination) {
      const gridApi = getGridApi();
      if (gridApi) {
        gridApi.addEventListener('paginationChanged', () => {
          updateQueryParams();
        });
      }
    }
  };

  // Base parameters shared by both table types
  const baseParams = {
    disableRowSelection,
    multiRowSelection,
    selectionColumnDef,
    cssClasses,
    onRowSelected: handleRowSelected,
    onSelectionChanged: handleSelectionChanged,
    onCellClicked: handleCellClicked,
    onGridReady: onGridReadyHandler,
    onSortChanged: handleSortChanged,
    onRowClicked: handleRowClicked,
    enableAdvancedFilter: true,
    pagination,
    paginationPageSize,
    initialState,
    disableSelectionOnRowClick,
    getRowId,
  };

  // Create grid options
  const gridOptions: GridOptions = isServerSide
    ? createServerSideGridOptions({
        ...baseParams,
        serverSideConfig: createServerSideConfig(serverSideConfig),
        serverSideDatasource: datasource,
        enableRowGrouping,
        groupDisplayType,
        autoGroupColumnDef,
        groupRowRendererParams,
        isServerSideGroupOpenByDefault,
        pagination,
        paginationPageSize,
        rowHeight,
      })
    : createClientSideGridOptions({
        ...baseParams,
        rowData,
      });

  // Helper to get current gridApi
  const getGridApi = (): GridApi | null => {
    return get(gridApiStore) || null;
  };

  const applyAdvancedFilterModel = () => {
    const gridApi = getGridApi();
    if (!gridApi) return;

    const currentSearchTerm = $searchTermStore;
    const currentFilterValues = $filterValuesStore;

    // For client-side tables, use quickFilterText for search
    if (!isServerSide) {
      gridApi.setGridOption('quickFilterText', currentSearchTerm || '');
    }
    const model = buildFilterModel({
      searchTerm: currentSearchTerm,
      filterValues: currentFilterValues,
      filters: $filterDefinitionsStore,
      includeSearch: isServerSide,
    });

    gridApi.setAdvancedFilterModel(model);

    // For server-side tables, force a refresh so the datasource receives the new filter/search state.
    // AG Grid doesn't always trigger a SSRM fetch automatically when advancedFilterModel changes.
    if (isServerSide) {
      if (pagination) {
        gridApi.paginationGoToFirstPage();
      }
      gridApi.refreshServerSide({purge: true});
    }

    updateQueryParams();
    updateLocalStorage();
  };

  const addFilter = (filterDef: Filter) => {
    activeFiltersStore.update(filters => {
      return [...filters, filterDef];
    });
  };

  const removeFilter = (columnKey: string) => {
    activeFiltersStore.update(filters =>
      filters.filter(f => f.columnKey !== columnKey)
    );
  };

  const setFilterValue = (key: string, value: FilterValue) => {
    setFilterValueUtil(filterValuesStore, key, value);
    applyAdvancedFilterModel();
  };

  const clearFilterColumn = (key: string) => {
    clearFilterColumnUtil(filterValuesStore, key);
    removeFilter(key);
    applyAdvancedFilterModel();
  };

  const clearAllFilters = () => {
    activeFiltersStore.set([]);
    filterValuesStore.set({});
    searchTermStore.set('');
    applyAdvancedFilterModel();
  };

  // Grid update methods
  const updateGridData = () => {
    const gridApi = getGridApi();
    if (!gridApi || isServerSide) return;
    gridApi.setGridOption('rowData', rowData);
  };

  const updateDatasource = () => {
    const gridApi = getGridApi();
    if (!gridApi || !isServerSide) return;
    gridApi.setGridOption('serverSideDatasource', datasource);
  };

  const onFilterChanged = () => {
    const gridApi = getGridApi();
    if (!gridApi) return;
    gridApi.onFilterChanged();
  };

  const updateColumnDefs = () => {
    const gridApi = getGridApi();
    if (!gridApi) return;

    const processedColumnDefs = columnDefs.map(col => {
      const filterDef = filterDefinitions.find(
        f => f.columnKey === col.field || f.columnKey === col.colId
      );

      if (!filterDef) {
        return col;
      }

      const updatedCol = {
        ...col,
        filter: true,
      };

      if (filterDef.filterType === 'number') {
        updatedCol.cellDataType = 'number';
      }

      if (filterDef.filterType === 'date') {
        updatedCol.cellDataType = 'dateTimeString';
      }

      return updatedCol;
    });

    // For server-side tables, add a hidden search column to allow filtering by search term
    // For client-side tables, we use quickFilterText instead
    if (isServerSide) {
      gridApi.setGridOption('columnDefs', [
        ...processedColumnDefs,
        {
          field: 'search',
          headerName: 'Search',
          hide: true,
          filter: 'agTextColumnFilter',
          suppressColumnsToolPanel: true,
        },
      ]);
    } else {
      gridApi.setGridOption('columnDefs', processedColumnDefs);
    }
  };

  const updateSummaryFooter = () => {
    const gridApi = getGridApi();
    if (!gridApi) return;
    gridApi.setGridOption(
      'pinnedBottomRowData',
      summaryFooter ? [summaryFooter] : undefined
    );
  };

  export const refreshServerSide = (
    route?: string[],
    purge: boolean = false
  ) => {
    const gridApi = getGridApi();
    if (!gridApi || !isServerSide) return;
    gridApi.refreshServerSide({route, purge});
  };

  export const getSelectedRows = () => {
    const gridApi = getGridApi();
    if (!gridApi) return [];
    return gridApi.getSelectedRows() as RowData[];
  };

  const clearSelection = () => {
    const gridApi = getGridApi();
    if (gridApi) {
      gridApi.deselectAll();
    }
  };

  // Reactive updates

  // updates to grid options on prop changes
  $: {
    const gridApi = getGridApi();
    if (gridApi) {
      (columnDefs, filterDefinitions, updateColumnDefs());
      (summaryFooter, updateSummaryFooter());

      if (!isServerSide) {
        (rowData, updateGridData());
      }

      if (isServerSide) {
        (datasource, updateDatasource());
      }
    }
  }

  // Keep filterDefinitionsStore in sync with prop changes
  $: filterDefinitionsStore.set(filterDefinitions);

  // keep active filters in sync with filter definitions
  $: {
    const {updatedFilters, removedKeys, hasChanges} =
      syncActiveFiltersWithDefinitions(
        $activeFiltersStore,
        $filterDefinitionsStore
      );

    if (hasChanges) {
      activeFiltersStore.set(updatedFilters);

      if (removedKeys.length > 0) {
        removedKeys.forEach(key => {
          clearFilterColumnUtil(filterValuesStore, key);
        });
        applyAdvancedFilterModel();
      }
    }
  }

  // Build props object
  const props: TableProps = {
    rowData,
    datasource,
    serverSideConfig,
    enableRowGrouping,
    groupDisplayType,
    autoGroupColumnDef,
    groupRowRendererParams,
    isServerSideGroupOpenByDefault,
    columnDefs,
    disableRowSelection,
    multiRowSelection,
    summaryFooter,
    initialState,
    pagination,
    paginationPageSize,
  };

  // Create and set context
  const tableContext: TableContext = {
    props,
    isServerSide,
    cssClasses,
    gridOptions,
    gridApi: gridApiStore,
    filterDefinitions: filterDefinitionsStore,
    activeFilters: activeFiltersStore,
    filterValues: filterValuesStore,
    hasActiveFilters: hasActiveFiltersStore,
    searchTerm: searchTermStore,
    selectedIds: selectedIdsStore,
    isSelectAllActive: isSelectAllActiveStore,
    excludedIds: excludedIdsStore,
    clearSelection,
    applyAdvancedFilterModel,
    setFilterValue,
    clearFilterColumn,
    updateColumnDefs,
    updateGridData,
    updateDatasource,
    updateSummaryFooter,
    onFilterChanged,
    addFilter,
    removeFilter,
    clearAllFilters,
    refreshServerSide,
    getSelectedRows,
  };

  setTableContext(tableContext);
</script>

<slot />
