import type {ColDef} from 'ag-grid-community';
import type {TabContext} from 'Utility/agGridTable/tabContext';
import type {TableFilter} from 'Utility/agGridTable/tabFilters';

export type SortOrder = 'asc' | 'desc';

export interface TableParams {
  page: number;
  perPage: number;
  sortField?: string;
  sortOrder?: SortOrder;
  searchText?: string;
  filters?: TableFilter[];
}

export interface RowData {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
}

export interface RowDataResult {
  rowsCount: number;
  rows: RowData[];
}

export type RowDataFn = (
  params: TableParams,
  tabName?: string
) => Promise<RowDataResult>;

export type ColumnDefsMap = Record<string, ColDef[]>;

export type ColumnDefsFn = () => Promise<ColumnDefsMap>;

export type SummaryFooterFn = (
  params: TableParams,
  tabName?: string
) => Promise<RowData | null>;

export type UpdateColumnDefsFn = (columnDefs: ColDef[]) => ColDef[];

export type GetInitialTabContextFn = (
  tabName: string
) => TabContext | undefined;

export type TabItem = {
  title: string;
  value: string;
  selected?: boolean;
  initialContext?: TabContext;
};

export type AddConditionEvent = CustomEvent<{
  filter: string;
  condition: string;
  value: string;
}>;

export type RemoveConditionEvent = CustomEvent<{
  filter: string;
  value: string;
}>;

export type RemoveFilterEvent = CustomEvent<{
  filter: string;
}>;
