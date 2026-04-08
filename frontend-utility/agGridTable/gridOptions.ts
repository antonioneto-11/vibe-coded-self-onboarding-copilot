import type {
  CellClickedEvent,
  ColDef,
  GridOptions,
  GridState,
  IServerSideDatasource,
  RowSelectedEvent,
  SelectionChangedEvent,
  SortChangedEvent,
  ValueFormatterParams,
} from 'ag-grid-community';
import {SELECTION_COLUMN_ID} from 'ag-grid-community';
import type {
  IGroupCellRendererParams,
  IsServerSideGroupOpenByDefaultParams,
} from 'ag-grid-enterprise';
import {Icon} from 'Catalyst/components/Icon';
import {
  sortAscendingIconGlyph,
  sortDescendingIconGlyph,
  sortIconDensity,
  sortIconSize,
  TABLE_FOOTER_HEIGHT,
  tableTheme,
} from 'Catalyst/components/Table';
import TooltipCell from 'Catalyst/components/Table/CellComponents/TooltipCell/TooltipCell.svelte';
import CellRenderer from 'Utility/agGridTable/CellRenderer';
import type {ServerSideTableConfig} from 'Utility/agGridTable/serverSideConfig';
import type {RowData} from 'Utility/agGridTable/types';

interface TableCssClasses {
  headerCell: string;
  cell: string;
  footerCell: string;
  row: string;
  rowClickable: string;
  footerRow: string;
  icon: string;
  groupRow: string;
}

interface BaseGridOptionsParams {
  disableRowSelection: boolean;
  multiRowSelection: boolean;
  disableHeaderCheckbox?: boolean;
  disableSelectionOnRowClick?: boolean;
  selectionColumnDef?: ColDef;
  cssClasses: TableCssClasses;
  enableAdvancedFilter?: boolean;
  pagination?: boolean;
  paginationPageSize?: number;
  initialState?: GridState | undefined;
  onRowSelected: (event: RowSelectedEvent) => void;
  onSelectionChanged?: (event: SelectionChangedEvent) => void;
  onCellClicked: (event: CellClickedEvent) => void;
  onGridReady: () => void;
  onFirstDataRendered?: () => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onRowClicked?: (event: any) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  getRowId?: (params: any) => string;
}

interface ClientSideSpecificParams {
  rowData: RowData[] | undefined;
  onSortChanged: (event: SortChangedEvent) => void;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onRowClicked?: (event: any) => void;
}

interface ServerSideSpecificParams {
  serverSideConfig?: ServerSideTableConfig;
  serverSideDatasource?: IServerSideDatasource;
  enableRowGrouping: boolean;
  groupDisplayType: 'singleColumn' | 'multipleColumns' | 'groupRows' | 'custom';
  autoGroupColumnDef: ColDef | undefined;
  groupRowRendererParams: IGroupCellRendererParams | undefined;
  initialState?: GridState | undefined;
  rowHeight?: 'auto' | number | undefined;
  isServerSideGroupOpenByDefault:
    | ((params: IsServerSideGroupOpenByDefaultParams) => boolean)
    | undefined;
}

interface ClientSideGridOptionsParams
  extends BaseGridOptionsParams, ClientSideSpecificParams {}
interface ServerSideGridOptionsParams
  extends BaseGridOptionsParams, ServerSideSpecificParams {}

const createSortIcon = (iconName: string, iconClass: string) => {
  return () => {
    const container = document.createElement('span');
    new Icon({
      target: container,
      props: {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        name: iconName as any,
        style: 'rounded',
        size: sortIconSize,
        density: sortIconDensity,
        class: iconClass,
      },
    });
    return container;
  };
};

/**
 * Formats cell value using the column's valueFormatter if present
 * AG Grid's server-side and client-side models have slightly different parameter structures
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const formatCellValue = (cellParams: any, isServerSide: boolean): any => {
  const colDef = cellParams.colDef;

  // No formatter defined, return raw value
  if (!colDef?.valueFormatter || typeof colDef.valueFormatter !== 'function') {
    return cellParams.value;
  }

  // Server-side needs explicit column and colDef in params
  if (isServerSide) {
    return colDef.valueFormatter({
      ...cellParams,
      column: cellParams.column!,
      colDef: cellParams.colDef!,
    });
  }

  // Client-side can use params directly
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return colDef.valueFormatter(cellParams as ValueFormatterParams<any, any>);
};

/**
 * Creates a cell renderer selector that wraps all cells with tooltip functionality
 * Respects custom renderers and group cells
 */
const createCellRendererSelector = (isServerSide = false) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return (cellParams: any) => {
    // Skip group cells and cells that already have custom renderers
    if (cellParams.node?.group || cellParams.colDef?.cellRenderer) {
      return undefined;
    }

    const displayValue = formatCellValue(cellParams, isServerSide);

    return {
      component: CellRenderer,
      params: {
        svelteComponent: TooltipCell,
        svelteComponentProps: {
          value: displayValue,
          setTooltip: cellParams.setTooltip,
        },
      },
    };
  };
};

/**
 * Creates base grid options shared by both client-side and server-side tables
 */
const createBaseGridOptions = (
  params: BaseGridOptionsParams
): Partial<GridOptions> => {
  const {
    cssClasses,
    disableRowSelection,
    multiRowSelection,
    disableHeaderCheckbox,
    selectionColumnDef,
    enableAdvancedFilter,
    pagination,
    paginationPageSize,
    initialState,
    getRowId,
  } = params;

  return {
    columnDefs: [],
    enableCellTextSelection: true,
    suppressRowClickSelection: true,
    suppressServerSideFullWidthLoadingRow: true,
    defaultColDef: {
      sortable: true,
      flex: 1,
      minWidth: 120,
      headerClass: cssClasses.headerCell,
      cellClassRules: {
        [cssClasses.cell]: () => true,
        [cssClasses.footerCell]: cellParams =>
          cellParams.node?.rowPinned === 'bottom',
      },
    },
    rowSelection: {
      mode: multiRowSelection ? 'multiRow' : 'singleRow',
      checkboxes: !disableRowSelection,
      headerCheckbox: !disableRowSelection && !disableHeaderCheckbox,
      enableClickSelection: false,
    },
    ...(selectionColumnDef && {selectionColumnDef}),
    icons: {
      sortAscending: createSortIcon(sortAscendingIconGlyph, cssClasses.icon),
      sortDescending: createSortIcon(sortDescendingIconGlyph, cssClasses.icon),
    },
    suppressMovableColumns: true,
    onRowSelected: params.onRowSelected,
    onSelectionChanged: params.onSelectionChanged,
    onCellClicked: params.onCellClicked,
    onGridReady: params.onGridReady,
    onFirstDataRendered: params.onFirstDataRendered,
    ...(getRowId && {getRowId}),

    theme: tableTheme,
    rowClassRules: {
      [cssClasses.row]: () => true,
      [cssClasses.rowClickable]: () => !disableRowSelection,
      [cssClasses.footerRow]: rowParams =>
        rowParams.node?.rowPinned === 'bottom',
      [cssClasses.groupRow]: rowParams => rowParams.node?.group === true,
    },
    tooltipShowDelay: 750,
    ...(enableAdvancedFilter && {
      enableAdvancedFilter: true,
      includeHiddenColumnsInAdvancedFilter: true,
    }),
    initialState,
    ...(pagination && {
      pagination: true,
      paginationPageSize:
        initialState?.pagination?.pageSize || paginationPageSize,
      suppressPaginationPanel: true,
    }),
    overlayNoRowsTemplate:
      '<span class="ag-overlay-no-rows-center">No results found. Try adjusting your search or filters.</span>',
  };
};

export const createClientSideGridOptions = (
  params: ClientSideGridOptionsParams
): GridOptions => {
  const baseOptions = createBaseGridOptions(params);
  const {rowData, onSortChanged, onRowClicked} = params;

  return {
    ...baseOptions,
    rowData,
    rowModelType: 'clientSide',
    getRowHeight: rowParams => {
      return rowParams.node?.rowPinned === 'bottom'
        ? TABLE_FOOTER_HEIGHT
        : undefined;
    },
    defaultColDef: {
      ...baseOptions.defaultColDef,
      autoHeight: true,
      cellRendererSelector: createCellRendererSelector(false),
    },
    onSortChanged,
    onRowClicked,
    includeHiddenColumnsInQuickFilter: true,
  };
};

export const createServerSideGridOptions = (
  params: ServerSideGridOptionsParams
): GridOptions => {
  const baseOptions = createBaseGridOptions(params);
  const {
    serverSideConfig,
    enableRowGrouping,
    autoGroupColumnDef,
    groupRowRendererParams,
    isServerSideGroupOpenByDefault,
    pagination,
    paginationPageSize,
    initialState,
    rowHeight,
  } = params;

  const cacheBlockSize = pagination
    ? initialState?.pagination?.pageSize || paginationPageSize
    : serverSideConfig?.cacheBlockSize;

  const maxBlocksInCache =
    rowHeight === 'auto' ? undefined : serverSideConfig?.maxBlocksInCache;

  return {
    ...baseOptions,
    rowModelType: 'serverSide',
    rowHeight: rowHeight === 'auto' ? undefined : rowHeight,
    cacheBlockSize: cacheBlockSize,
    maxBlocksInCache,
    ...(serverSideConfig && {
      maxConcurrentDatasourceRequests:
        serverSideConfig?.maxConcurrentDatasourceRequests,
      blockLoadDebounceMillis: serverSideConfig?.blockLoadDebounceMillis,
    }),
    // Apply grouping configuration
    ...(isServerSideGroupOpenByDefault && {
      isServerSideGroupOpenByDefault,
    }),
    ...(enableRowGrouping && {
      groupAllowUnbalanced: true,
      groupDisplayType: 'groupRows',
      autoGroupColumnDef,
      groupRowRendererParams,
    }),
    defaultColDef: {
      ...baseOptions.defaultColDef,
      cellRendererSelector: createCellRendererSelector(true),
      autoHeight: rowHeight === 'auto',
    },
    onRowClicked: event => {
      if (event.node.rowPinned) return;
      // Don't allow selection of group rows (only leaf rows should be selectable)
      if (event.node.group) return;

      // Check if selection column was clicked via DOM attribute
      const target = event.event?.target as HTMLElement | null;
      const colId = target?.closest('[col-id]')?.getAttribute('col-id');
      const isSelectionColumn = colId === SELECTION_COLUMN_ID;

      // Always toggle selection when clicking the selection column
      if (isSelectionColumn) {
        const isSelected = event.node.isSelected();
        event.node.setSelected(!isSelected);
        return; // Don't trigger onRowClicked
      }

      // For other columns, respect disableSelectionOnRowClick setting
      if (!params.disableSelectionOnRowClick) {
        const isSelected = event.node.isSelected();
        event.node.setSelected(!isSelected);
      }

      params.onRowClicked?.(event);
    },
    serverSideInitialRowCount:
      (initialState?.pagination?.page || 0) * (paginationPageSize || 1) + 1,
  };
};
