import type {ColDef, IServerSideDatasource} from 'ag-grid-community';
import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {
  buildCptFiltersArray,
  getTestCategoryLabel,
} from 'Utility/campaignPerformanceTracker';
import type {
  CptFilterItem,
  GroupingColumn,
  ImportableCampaign,
  ImportCampaignsApiParams,
  ImportCampaignsApiResponse,
  ImportCampaignsFilters,
} from './types';
import {groupedCampaignsFilters} from './groupedCampaigns';
import {investmentAmountCellRenderer} from './metricCellRenderers';
import {type FilterListItem} from 'Utility/agGridTable/tabFilters';

const COLUMN_HEADER_MAP: Record<GroupingColumn, string> = {
  campaign_name: getTestCategoryLabel('campaign_name'),
  ad_name: getTestCategoryLabel('ad_name'),
  ad_set_group_name: getTestCategoryLabel('ad_set_group_name'),
  creative_theme: getTestCategoryLabel('creative_theme'),
  creative_theme_ad: getTestCategoryLabel('creative_theme_ad'),
};

export const GROUPING_ENTITY_PLATFORM_COLUMNS: GroupingColumn[] = [
  'ad_name',
  'creative_theme',
  'creative_theme_ad',
];

/**
 * Filter configuration for grouped campaigns table
 */
export const importCampaignsFilters: FilterListItem[] = [
  ...groupedCampaignsFilters.filter(filter => filter.value === 'platform'),
];

export const getImportCampaignsColumnDefs = (
  groupingColumn: GroupingColumn
): ColDef[] => {
  const columns: ColDef[] = [
    {
      field: 'grouping_value',
      headerName: COLUMN_HEADER_MAP[groupingColumn],
      sortable: true,
      type: 'leftAligned',
    },
    {
      field: 'platform',
      headerName: 'Platform',
      sortable: true,
      type: 'leftAligned',
      flex: 0,
    },
    {
      field: 'spend',
      headerName: 'Spend',
      sortable: true,
      type: 'rightAligned',
      cellRendererSelector: investmentAmountCellRenderer,
      flex: 0,
    },
  ];

  // Add hidden grouping_entity_platform column for grouping types that store value+platform
  if (GROUPING_ENTITY_PLATFORM_COLUMNS.includes(groupingColumn)) {
    columns.push({
      field: 'grouping_entity_platform',
      headerName: 'Grouping Entity Platform',
      hide: true, // Hidden column for storage purposes
    });
  }

  return columns;
};

const buildImportCampaignsUrl = (
  dealId: string,
  groupingColumn: GroupingColumn,
  filters: CptFilterItem[],
  sortField?: string,
  sortDirection?: 'asc' | 'desc',
  searchText?: string
): string => {
  const queryParams = new URLSearchParams();
  queryParams.append('grouping_column', groupingColumn);
  queryParams.append('filters', JSON.stringify(filters));

  if (sortField) {
    queryParams.append('sort_field', sortField);
  }
  if (sortDirection) {
    queryParams.append('sort_order', sortDirection);
  }
  if (searchText) {
    queryParams.append('search_text', searchText);
  }

  return `deals/${dealId}/marketing/campaign_performance_tracker/campaigns/get?${queryParams.toString()}`;
};

export const fetchImportableCampaigns = async (
  params: ImportCampaignsApiParams
): Promise<ImportCampaignsApiResponse> => {
  const {
    dealId,
    startDate,
    endDate,
    issuerId,
    groupingColumn,
    sortField,
    sortDirection,
    searchText,
    optionalFilters,
  } = params;

  const filters = buildCptFiltersArray(
    startDate,
    endDate,
    issuerId,
    undefined,
    optionalFilters || []
  );
  const url = buildImportCampaignsUrl(
    dealId,
    groupingColumn,
    filters,
    sortField,
    sortDirection,
    searchText
  );

  const data = await api.getJson<ImportableCampaign[]>(ApiTarget.V1, url);
  const rawData = Array.isArray(data) ? data : [];

  return {
    rowData: rawData,
    rowCount: rawData.length,
  };
};

export const fetchImportableCampaignsWithErrorHandling = async (
  params: ImportCampaignsApiParams
): Promise<ImportCampaignsApiResponse> => {
  try {
    return await fetchImportableCampaigns(params);
  } catch (error) {
    console.error(error);
    return {rowData: [], rowCount: 0};
  }
};

const extractSortParams = (
  sortModel: {colId: string; sort: 'asc' | 'desc'}[]
): {sortField?: string; sortDirection?: 'asc' | 'desc'} => {
  if (!sortModel || sortModel.length === 0) {
    return {};
  }
  const firstSort = sortModel[0];
  return {
    sortField: firstSort.colId,
    sortDirection: firstSort.sort,
  };
};

export const createImportCampaignsDatasource = (
  filters: ImportCampaignsFilters
): IServerSideDatasource => {
  return {
    getRows: async params => {
      try {
        const {sortModel} = params.request;
        const {sortField, sortDirection} = extractSortParams(sortModel);

        const response = await fetchImportableCampaignsWithErrorHandling({
          ...filters,
          sortField,
          sortDirection,
        });

        params.success({
          rowData: response.rowData,
          rowCount: response.rowCount,
        });
      } catch (error) {
        console.error('[ImportCampaigns Datasource] Error:', error);
        params.fail();
      }
    },
  };
};
