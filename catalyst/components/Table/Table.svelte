<script lang="ts">
  import type {
    CellClickedEvent,
    ColDef,
    GridApi,
    GridOptions,
    IServerSideDatasource,
    RowSelectedEvent,
    SortChangedEvent,
  } from 'ag-grid-community';
  import {
    AllCommunityModule,
    createGrid,
    ModuleRegistry,
    TooltipModule,
  } from 'ag-grid-community';
  import {getEnvironmentVariable} from 'Utility/document';

  import type {IGroupCellRendererParams} from 'ag-grid-enterprise';
  import {
    LicenseManager,
    RowGroupingModule,
    ServerSideRowModelApiModule,
    ServerSideRowModelModule,
  } from 'ag-grid-enterprise';
  import {snakeCase} from 'lodash';
  import {createEventDispatcher, onMount} from 'svelte';
  import type {Sorting} from 'Types/agGridTable';
  import {
    createClientSideGridOptions,
    createServerSideGridOptions,
  } from 'Utility/agGridTable/gridOptions';
  import type {ServerSideTableConfig} from 'Utility/agGridTable/serverSideConfig';
  import type {RowData} from 'Utility/agGridTable/types';
  import {table} from '.';
  import '../../tokens/output/table/table-footer-cell.css';
  import '../../tokens/output/table/table-footer-row.css';

  export let rowData: RowData[] | undefined = undefined;
  export let currentSorting: Sorting | null = null;

  // Server-side row model specific props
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
  export let disableHeaderCheckbox: boolean = false;
  export let summaryFooter: RowData | null = null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let getRowId: ((params: any) => string) | undefined = undefined;

  const isServerSide = datasource !== undefined;

  const {
    base,
    cell,
    row,
    rowClickable,
    groupRow,
    footerRow,
    footerCell,
    headerCell,
    icon,
  } = table();

  const cssClasses = {
    headerCell: headerCell(),
    cell: cell(),
    footerCell: footerCell(),
    row: row(),
    rowClickable: rowClickable(),
    groupRow: groupRow(),
    footerRow: footerRow(),
    icon: icon(),
  };

  ModuleRegistry.registerModules([
    AllCommunityModule,
    TooltipModule,
    ...(isServerSide
      ? [
          ServerSideRowModelModule,
          ServerSideRowModelApiModule,
          RowGroupingModule,
        ]
      : []),
  ]);

  let gridApi: GridApi;
  let agGridEl: HTMLElement;

  const dispatch = createEventDispatcher();

  const onRowSelected = (event: RowSelectedEvent) => {
    if (disableRowSelection) {
      event.node.setSelected(false);
    }

    dispatch('rowSelected', event);
  };

  const onSortChanged = (event: SortChangedEvent) => {
    event.columns.forEach(column => {
      dispatch('sortChanged', column);
    });
  };

  const onCellClicked = (event: CellClickedEvent) => {
    dispatch('cellClicked', event);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onRowClickedHandler = (event: any) => {
    if (event.node.rowPinned) return;

    const isSelected = event.node.isSelected();
    event.node.setSelected(!isSelected);
  };

  const onGridReadyHandler = () => {
    updateColumnDefs();

    if (isServerSide) {
      updateDatasource();
    } else {
      updateGridData();
      updateSummaryFooter();
    }
    dispatch('gridReady');
  };

  const onFirstDataRenderedHandler = () => {
    dispatch('firstDataRendered');
  };

  export const getApi = (): GridApi | undefined => {
    return gridApi;
  };

  export const getServerSideSelectionState = () => {
    return gridApi?.getServerSideSelectionState();
  };

  // Base parameters shared by both table types
  const baseParams = {
    disableRowSelection,
    multiRowSelection,
    disableHeaderCheckbox,
    cssClasses,
    onRowSelected,
    onCellClicked,
    onGridReady: onGridReadyHandler,
    onFirstDataRendered: onFirstDataRenderedHandler,
    getRowId,
  };

  const gridOptions: GridOptions = isServerSide
    ? createServerSideGridOptions({
        ...baseParams,
        serverSideConfig,
        enableRowGrouping,
        groupDisplayType,
        autoGroupColumnDef,
        groupRowRendererParams,
        isServerSideGroupOpenByDefault,
      })
    : createClientSideGridOptions({
        ...baseParams,
        rowData,
        onSortChanged,
        onRowClicked: onRowClickedHandler,
      });

  // Client-side specific: Updates row data (client-side only uses rowData prop)
  const updateGridData = () => {
    if (!gridApi || isServerSide) return;
    gridApi.setGridOption('rowData', rowData);
  };

  // Client-side specific: Apply sorting state (server-side handles sorting on backend)
  const setCurrentSorting = () => {
    if (!gridApi || isServerSide) return;

    const columnState = gridApi.getColumnState();
    const updatedColumnState = columnState.map(col => {
      const isSorted = currentSorting?.field === snakeCase(col.colId);
      return {
        ...col,
        sort: isSorted ? currentSorting?.order : null,
      };
    });

    gridApi.applyColumnState({
      state: updatedColumnState,
    });
  };

  // Server-side specific: Update datasource for server-side row model
  const updateDatasource = () => {
    if (!gridApi || !isServerSide) return;
    gridApi.setGridOption('serverSideDatasource', datasource);
  };

  // Server-side specific: Refresh server-side cache
  export const refreshServerSide = (
    route?: string[],
    purge: boolean = false
  ) => {
    if (!gridApi || !isServerSide) return;
    gridApi.refreshServerSide({route, purge});
  };

  // Select rows by matching a field value
  // For server-side, this iterates over currently loaded nodes
  export const selectRowsByFieldValue = (
    fieldName: string,
    values: string[]
  ) => {
    if (!gridApi || values.length === 0) return;
    const valuesSet = new Set(values);
    gridApi.forEachNode(node => {
      if (node.data && valuesSet.has(node.data[fieldName])) {
        node.setSelected(true);
      }
    });
  };

  // Get a row node by row ID (requires getRowId to be configured)
  export const getRowNodeById = (rowId: string | number) => {
    if (!gridApi) return null;
    return gridApi.getRowNode(String(rowId));
  };

  // Select rows by row IDs (requires getRowId to be configured)
  export const selectRowsById = (rowIds: string[]) => {
    if (!gridApi || rowIds.length === 0) return;
    rowIds.forEach(id => {
      const rowNode = gridApi.getRowNode(id);
      if (rowNode) {
        rowNode.setSelected(true);
      }
    });
  };

  const updateColumnDefs = () => {
    if (!gridApi) return;

    const columnDefsWithComparator = columnDefs.map(col => {
      return {
        ...col,
        comparator: () => 0,
      };
    });

    gridApi.setGridOption('columnDefs', columnDefsWithComparator);

    // Only apply sorting for client-side (server handles it)
    if (!isServerSide) {
      setCurrentSorting();
    }
  };

  // Shared: Both client and server-side tables can have summary footers
  const updateSummaryFooter = () => {
    if (!gridApi) return;
    gridApi.setGridOption(
      'pinnedBottomRowData',
      summaryFooter ? [summaryFooter] : undefined
    );
  };

  // Separate reactive statements to prevent unintended side effects
  // Each dependency change only triggers its own update function
  $: if (gridApi) {
    (columnDefs, updateColumnDefs());
  }

  $: if (gridApi) {
    (summaryFooter, updateSummaryFooter());
  }

  $: if (gridApi && !isServerSide) {
    (rowData, updateGridData());
  }

  $: if (gridApi && isServerSide) {
    (datasource, updateDatasource());
  }

  onMount(() => {
    const aggridLicense = getEnvironmentVariable('SVELTE_APP_AGGRID_LICENSE');

    if (aggridLicense) {
      LicenseManager.setLicenseKey(aggridLicense);
    }

    gridApi = createGrid(agGridEl, gridOptions);
  });
</script>

<div class="table-wrapper w-full">
  <div class={base()} bind:this={agGridEl} data-testid="ag-grid-table" />
</div>

<style lang="postcss">
  .table-wrapper {
    & :global(.ag-body-horizontal-scroll) {
      &:not(.ag-invisible) {
        height: 1rem !important;
        min-height: 1rem !important;
        max-height: 1rem !important;
        padding-right: 6px !important;
        padding-left: 6px !important;
        align-items: center;
      }
    }
    & :global(.ag-body-horizontal-scroll-viewport) {
      min-height: 0.375rem !important;
      max-height: 0.375rem !important;
      @apply scrollbar-h-[0.375rem] scrollbar scrollbar-thumb-[#d4d4d4] scrollbar-track-transparent scrollbar-thumb-rounded-full;
    }

    & :global(.ag-cell-wrapper) {
      min-height: 100%;
    }

    & :global(.ag-group-value) {
      width: 100% !important;
    }

    & :global(.ag-row-group) {
      overflow: visible !important;
    }

    & :global(.ag-sticky-top) {
      overflow: visible !important;
    }

    & :global(.ag-sticky-top-full-width-container) {
      overflow: visible !important;
    }
  }
</style>
