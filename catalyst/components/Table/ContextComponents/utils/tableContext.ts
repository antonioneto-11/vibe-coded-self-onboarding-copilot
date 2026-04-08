import type {
  ColDef,
  GridApi,
  GridOptions,
  GridState,
  IServerSideDatasource,
} from 'ag-grid-community';
import type {IGroupCellRendererParams} from 'ag-grid-enterprise';
import {setContext, getContext} from 'svelte';
import type {Readable, Writable} from 'svelte/store';
import type {Sorting} from 'Types/agGridTable';
import type {ServerSideTableConfig} from 'Utility/agGridTable/serverSideConfig';
import type {RowData} from 'Utility/agGridTable/types';
import type {
  TextFilterConfig,
  NumberFilterConfig,
  DateFilterConfig,
  TextFilterValue,
  NumberFilterValue,
  DateFilterValue,
} from 'Catalyst/components/FilterBadgeV2';

// Re-export value types for convenience
export type {TextFilterValue, NumberFilterValue, DateFilterValue};

export const TABLE_CONTEXT_KEY = 'catalyst-table-context';

export interface TableProps {
  rowData?: RowData[];
  currentSorting?: Sorting | null;
  datasource?: IServerSideDatasource;
  serverSideConfig?: ServerSideTableConfig;
  enableRowGrouping?: boolean;
  groupDisplayType?:
    | 'singleColumn'
    | 'multipleColumns'
    | 'groupRows'
    | 'custom';
  autoGroupColumnDef?: ColDef;
  groupRowRendererParams?: IGroupCellRendererParams;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  isServerSideGroupOpenByDefault?: (params: any) => boolean;
  columnDefs: ColDef[];
  disableRowSelection?: boolean;
  multiRowSelection?: boolean;
  summaryFooter?: RowData | null;
  initialState?: GridState;
  pagination?: boolean;
  paginationPageSize?: number;
}

export interface TableCssClasses {
  headerCell: string;
  cell: string;
  footerCell: string;
  row: string;
  rowClickable: string;
  groupRow: string;
  footerRow: string;
  icon: string;
}

export interface TextFilter {
  label: string;
  columnKey: string;
  filterType: 'text';
  config: TextFilterConfig;
  apiParam?: string; // Optional, defaults to `filter_${columnKey}`
}

export interface NumberFilter {
  label: string;
  columnKey: string;
  filterType: 'number';
  config: NumberFilterConfig;
  apiParamMin?: string; // Optional, defaults to `filter_${columnKey}_min`
  apiParamMax?: string; // Optional, defaults to `filter_${columnKey}_max`
}

export interface DateFilter {
  label: string;
  columnKey: string;
  filterType: 'date';
  config: DateFilterConfig;
  apiParamStart?: string; // Optional, defaults to `filter_${columnKey}_start`
  apiParamEnd?: string; // Optional, defaults to `filter_${columnKey}_end`
}

export type Filter = TextFilter | NumberFilter | DateFilter;

export type FilterValue = TextFilterValue | NumberFilterValue | DateFilterValue;

export interface TableContext {
  // Props
  props: TableProps;

  // Derived state
  isServerSide: boolean;
  cssClasses: TableCssClasses;
  gridOptions: GridOptions;

  // Grid API (set by BaseTable after initialization)
  gridApi: Writable<GridApi | null>;

  // Filter state
  filterDefinitions: Writable<Filter[]>;
  activeFilters: Writable<Filter[]>;
  filterValues: Writable<Record<string, FilterValue>>;
  hasActiveFilters: Readable<boolean>;

  // Search state
  searchTerm: Writable<string>;

  // Selection state
  selectedIds: Writable<string[]>;
  isSelectAllActive: Writable<boolean>;
  excludedIds: Writable<string[]>;
  clearSelection: () => void;

  // Combined filter model application
  applyAdvancedFilterModel: () => void;

  // Filter value methods
  setFilterValue: (key: string, value: FilterValue) => void;
  clearFilterColumn: (key: string) => void;

  // Methods
  updateColumnDefs: () => void;
  updateGridData: () => void;
  updateDatasource: () => void;
  updateSummaryFooter: () => void;
  onFilterChanged: () => void;
  addFilter: (filter: Filter) => void;
  removeFilter: (columnKey: string) => void;
  clearAllFilters: () => void;
  refreshServerSide: (route?: string[], purge?: boolean) => void;
  getSelectedRows: () => RowData[];
}

export const setTableContext = (tableContext: TableContext) => {
  setContext(TABLE_CONTEXT_KEY, tableContext);
};

export const getTableContext = (): TableContext => {
  const tableContext = getContext<TableContext>(TABLE_CONTEXT_KEY);
  if (!tableContext) {
    throw new Error('TableContext must be used within a TableContextProvider');
  }
  return tableContext;
};
