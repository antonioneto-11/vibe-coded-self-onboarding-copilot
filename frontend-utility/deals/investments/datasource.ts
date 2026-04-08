import type {
  AdvancedFilterModel,
  IServerSideDatasource,
  IServerSideGetRowsParams,
} from 'ag-grid-community';
import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {
  createFilterParser,
  buildApiQueryParams,
} from 'Catalyst/components/Table/ContextComponents/utils/filters';
import {investorsFilterDefs} from './filterDefs';

type SortModelItem = {colId: string; sort: 'asc' | 'desc'};
const parseAdvancedFilterModel = createFilterParser(investorsFilterDefs);

// Columns that support server-side sorting (must match backend SORTABLE_FIELDS)
const SORTABLE_COLUMNS = new Set([
  'name',
  'email',
  'status',
  'investment_amount',
  'created_at',
  'invited_at',
  'signed_at',
]);

const mapSortBy = (sortModel: SortModelItem[] | undefined) => {
  const first = sortModel?.[0];
  if (!first?.colId) return {};

  const sortBy = SORTABLE_COLUMNS.has(first.colId) ? first.colId : null;
  if (!sortBy) return {};

  return {
    sort_by: sortBy,
    sort_order: first.sort,
  };
};

export const createInvestorsDatasource = (
  dealId: number
): IServerSideDatasource => {
  return {
    getRows: async (params: IServerSideGetRowsParams) => {
      const request = params.request;
      const startRow = request?.startRow;
      const endRow = request?.endRow;
      const sortModel = request?.sortModel;
      const advancedFilterModel = request?.filterModel as
        | AdvancedFilterModel
        | undefined;

      const safeStartRow = typeof startRow === 'number' ? startRow : 0;
      const safeEndRow =
        typeof endRow === 'number' ? endRow : safeStartRow + 25;

      const perPage = Math.min(100, Math.max(1, safeEndRow - safeStartRow));
      const page = Math.floor(safeStartRow / perPage) + 1;

      const parsedFilters = parseAdvancedFilterModel(advancedFilterModel);

      try {
        // API query params for the investments endpoint (not the browser URL query params managed by TableContextProvider)
        const apiQueryParams = buildApiQueryParams(
          parsedFilters,
          investorsFilterDefs
        );

        // Add pagination params
        apiQueryParams.set('page', String(page));
        apiQueryParams.set('per_page', String(perPage));

        // Add sorting params
        const sortParams = mapSortBy(sortModel as SortModelItem[] | undefined);
        if (sortParams.sort_by)
          apiQueryParams.set('sort_by', sortParams.sort_by);
        if (sortParams.sort_order)
          apiQueryParams.set('sort_order', sortParams.sort_order);
        const response = await api.get(
          ApiTarget.V1,
          `deals/${dealId}/investments?${apiQueryParams.toString()}`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch investments');
        }

        const rowData = await response.json();
        const rowCount = Number(response.headers.get('x-total') || 0);

        params.success({
          rowData: Array.isArray(rowData) ? rowData : rowData?.items || [],
          rowCount,
        });

        if (rowCount === 0) {
          params.api?.showNoRowsOverlay();
        } else {
          params.api?.hideOverlay();
        }
      } catch (error) {
        console.error(
          '[Investors Datasource] Failed to fetch investments:',
          error
        );
        params.fail();
      }
    },
  };
};
