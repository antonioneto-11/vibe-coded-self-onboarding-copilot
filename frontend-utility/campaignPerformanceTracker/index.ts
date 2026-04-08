import {getLocalTimeZone, today} from '@internationalized/date';
import {FilterCondition} from 'Catalyst/components/FilterBadge';
import {snakeCase} from 'lodash';
import {DateTime} from 'luxon';
import {ApiTarget} from 'Types/api';
import type {FilterListItem, TableFilter} from 'Utility/agGridTable/tabFilters';
import {AvailableConnectors, FilterType} from 'Utility/agGridTable/tabFilters';
import type {TabItem} from 'Utility/agGridTable/types';
import api from 'Utility/api';
import type {
  CampaignGroupsResponse,
  CampaignRowData,
  CptFilterItem,
  CreateCampaignGroupsPayload,
  GroupApiItem,
  GroupedCampaignsApiParams,
  GroupedCampaignsApiResponse,
  GroupPayload,
  GroupResponse,
  GroupRowData,
} from 'Utility/cpt/types';
import {GroupStatuses} from 'Utility/cpt/types';
import type {DateRange} from 'Utility/dateRangePicker';
import * as yup from 'yup';

const localTZ = getLocalTimeZone();
const currentDate = today(localTZ);

const firstDayOfMonth = currentDate.set({day: 1});
const firstDayOfLastMonth = currentDate.subtract({months: 1}).set({day: 1});
const lastDayOfLastMonth = firstDayOfMonth.subtract({days: 1});
const firstDayOfYear = currentDate.set({month: 1, day: 1});

type IssuerResponse = {
  issuers: {
    id: string;
    name: string;
  }[];
};

type PlatformResponse = {
  platforms: string[];
};

export const datesRanges: Map<string, DateRange> = new Map([
  [
    'last7Days',
    {
      label: 'Last 7 days',
      startDate: currentDate.subtract({days: 7}).toString(),
      endDate: currentDate.toString(),
    },
  ],
  [
    'last14Days',
    {
      label: 'Last 14 days',
      startDate: currentDate.subtract({days: 14}).toString(),
      endDate: currentDate.toString(),
    },
  ],
  [
    'last30Days',
    {
      label: 'Last 30 days',
      startDate: currentDate.subtract({days: 30}).toString(),
      endDate: currentDate.toString(),
    },
  ],
  [
    'last90Days',
    {
      label: 'Last 90 days',
      startDate: currentDate.subtract({days: 90}).toString(),
      endDate: currentDate.toString(),
    },
  ],
  [
    'last6Months',
    {
      label: 'Last 6 months',
      startDate: currentDate.subtract({months: 6}).toString(),
      endDate: currentDate.toString(),
    },
  ],
  [
    'lastYear',
    {
      label: 'Last year',
      startDate: currentDate.subtract({years: 1}).toString(),
      endDate: currentDate.toString(),
    },
  ],
  [
    'thisMonth',
    {
      label: 'This month',
      startDate: firstDayOfMonth.toString(),
      endDate: currentDate.toString(),
    },
  ],
  [
    'lastMonth',
    {
      label: 'Last month',
      startDate: firstDayOfLastMonth.toString(),
      endDate: lastDayOfLastMonth.toString(),
    },
  ],
  [
    'yearToDate',
    {
      label: 'Year to date',
      startDate: firstDayOfYear.toString(),
      endDate: currentDate.toString(),
    },
  ],
  [
    'custom',
    {
      label: 'Custom range',
      startDate: currentDate.toString(),
      endDate: currentDate.toString(),
    },
  ],
]);

const defaultRangeValue = datesRanges.get('last90Days');
if (!defaultRangeValue) {
  throw new Error('Default date range (last90Days) not found in datesRanges');
}
export const defaultRange: DateRange = defaultRangeValue;

// Converts a datesRanges key (camelCase) to the backend API format (snake_case).
export const mapPresetKeyToBackend = (key: string): string => snakeCase(key);

/**
 * Given concrete start/end date strings, resolve the matching datesRanges
 * preset (if any) and return the display label plus the preset key.
 * Falls back to a formatted custom range string when no preset matches.
 */
export const resolveDateRangeFromDates = (
  startDate: string,
  endDate: string
): {label: string; key: string} => {
  for (const [key, range] of datesRanges.entries()) {
    if (
      key !== 'custom' &&
      range.startDate === startDate &&
      range.endDate === endDate
    ) {
      return {label: range.label, key};
    }
  }
  return {label: `${startDate} – ${endDate}`, key: 'custom'};
};

export interface FilterableColumn {
  field: string;
  label: string;
  type: string;
  phase: string;
  operators: string[];
}

export interface GroupableDimension {
  field: string;
  label: string;
}

export interface AvailableColumn {
  field: string;
  label: string;
  category: string;
  default: boolean;
}

export interface ReportingMetadata {
  filterable_columns: FilterableColumn[];
  groupable_dimensions: GroupableDimension[];
  available_columns: AvailableColumn[];
}

export type CptReportResponse = {
  id: number;
  name: string;
  icon?: string;
  description?: string;
  global?: boolean;
  user_id?: number;
  filter_config: {
    mandatory?: {
      issuer_id?: number;
      date?: {start_date?: string; end_date?: string; preset?: string};
    };
    filter_groups?: {
      phase: 'where' | 'having';
      connector: 'OR';
      conditions: {
        field: string | null;
        operator: string | null;
        value: string | [string, string] | null;
      }[];
    }[];
    group_connector?: string;
  };
  aggregation_config: {
    dimension: string;
    columns: string[];
  };
  sort_config: {
    sort_field?: string;
    sort_order?: string;
  };
  column_config: {
    columns: string[];
  };
};

export type ExecuteReportResponse = {
  report: CptReportResponse;
  rows: Record<string, unknown>[];
  row_count: number;
};

export const getCptReports = async (
  dealId: string,
  issuerId?: string | null,
  signal?: AbortSignal
): Promise<CptReportResponse[]> => {
  const queryParams = new URLSearchParams();
  if (issuerId) {
    queryParams.append('issuer_id', issuerId);
  }
  const url = `deals/${dealId}/marketing/cpt/reports?${queryParams.toString()}`;
  const data = await api.getJson<CptReportResponse[]>(ApiTarget.V1, url, {
    signal,
  });
  return data;
};

export const executeReport = async (
  dealId: string,
  reportId: number,
  signal?: AbortSignal
): Promise<ExecuteReportResponse> => {
  const url = `deals/${dealId}/marketing/cpt/reports/${reportId}/execute`;
  return api.getJson<ExecuteReportResponse>(ApiTarget.V1, url, {signal});
};

export const saveCptReport = async (
  dealId: string,
  reportId: number,
  payload: Record<string, unknown>
): Promise<CptReportResponse> => {
  const url = `deals/${dealId}/marketing/cpt/reports/${reportId}`;
  return api.patchJson<CptReportResponse>(ApiTarget.V1, url, payload);
};

export const deleteCptReport = async (
  dealId: string,
  reportId: number
): Promise<void> => {
  const url = `deals/${dealId}/marketing/cpt/reports/${reportId}`;
  // Use delete method instead of deleteJson to avoid parsing the response body
  // as the response body is empty for this endpoint
  const response = await api.delete(ApiTarget.V1, url);

  if (!response.ok) {
    throw new Error('Failed to delete report');
  }
};

/**
 * Fetches the CPT reporting metadata (filterable columns, dimensions, metrics)
 * from the backend. Intended to be called once on report layout mount.
 */
export const getReportMetadata = async (
  dealId: string,
  signal?: AbortSignal
): Promise<ReportingMetadata> => {
  const url = `deals/${dealId}/marketing/cpt/reports/metadata`;
  const data = await api.getJson<ReportingMetadata>(ApiTarget.V1, url, {
    signal,
  });
  return data;
};

export const mockCampaigns = [
  {id: 1, name: 'Summer Campaign 2024', issuer: 'TechCorp Inc'},
  {id: 2, name: 'Product Launch Q3', issuer: 'InnovateLabs'},
  {id: 3, name: 'Brand Awareness Drive', issuer: 'TechCorp Inc'},
  {id: 4, name: 'Holiday Special', issuer: 'StartupXYZ'},
  {id: 5, name: 'Investor Outreach', issuer: 'GrowthVentures'},
  {id: 6, name: 'Email Campaign Alpha', issuer: 'InnovateLabs'},
  {id: 7, name: 'Social Media Boost', issuer: 'StartupXYZ'},
];

export const cptFilters: FilterListItem[] = [
  {
    label: 'Issuer',
    value: 'issuer',
    type: FilterType.STRING,
  },
];

export type IssuerOption = {key: string; label: string};

const buildDateFilter = (startDate: string, endDate: string) => [
  {
    field: 'date',
    field_type: 'string',
    connector: 'AND',
    conditions: [
      {condition: '>=', value: startDate},
      {condition: '<=', value: endDate},
    ],
  },
];

export const getIssuers = async (
  dealId: string,
  startDate: string,
  endDate: string,
  signal?: AbortSignal
): Promise<IssuerOption[]> => {
  const queryParams = new URLSearchParams();

  const issuerFilters = buildDateFilter(startDate, endDate);

  queryParams.append('filters', JSON.stringify(issuerFilters));

  const url = `deals/${dealId}/marketing/cpt/issuers?${queryParams.toString()}`;

  const data = await api.getJson<IssuerResponse>(ApiTarget.V1, url, {signal});

  if (!data.issuers) {
    throw new Error('Failed to fetch issuers for given date range');
  }

  return data.issuers
    .filter(issuer => issuer.id !== null)
    .map(issuer => ({
      key: issuer.id,
      label: issuer.name,
    }));
};

export const getUpdatedSelectedIssuerId = (
  currentIssuerId: string | null,
  updatedIssuersList: IssuerOption[]
): string | null => {
  if (!currentIssuerId) return null;
  const stillExists = updatedIssuersList.some(
    issuer => issuer.key === currentIssuerId
  );
  return stillExists ? currentIssuerId : null;
};

export const createGroup = async (dealId: string, payload: GroupPayload) => {
  const url = `deals/${dealId}/marketing/campaign_performance_tracker/groups`;

  const response = await api.postJson<GroupResponse>(
    ApiTarget.V1,
    url,
    payload
  );

  return response.id;
};

export const createCampaignGroups = async (
  dealId: string,
  payload: CreateCampaignGroupsPayload
) => {
  const url = `deals/${dealId}/marketing/campaign_performance_tracker/campaign_groups`;

  const response = await api.postJson<CampaignGroupsResponse>(
    ApiTarget.V1,
    url,
    payload
  );

  return response.inserted_count;
};

export const fetchGroupsForMove = async (
  dealId: string,
  startDate: string,
  endDate: string,
  issuerId: string,
  status?: GroupStatuses
): Promise<GroupApiItem[]> => {
  const filters = buildCptFiltersArray(
    startDate,
    endDate,
    issuerId,
    status,
    []
  );
  const queryParams = new URLSearchParams();
  queryParams.append('filters', JSON.stringify(filters));

  const url = `deals/${dealId}/marketing/campaign_performance_tracker/groups?${queryParams.toString()}`;

  const data = await api.getJson<GroupApiItem[]>(ApiTarget.V1, url);

  return Array.isArray(data) ? data : [];
};

export const deleteCampaignGroups = async (
  dealId: string,
  campaignGroupIds: number[]
): Promise<void> => {
  const url = `deals/${dealId}/marketing/campaign_performance_tracker/campaign_groups`;

  await api.deleteJson(ApiTarget.V1, url, {
    campaign_group_ids: campaignGroupIds,
  });
};

export const moveCampaignGroups = async (
  dealId: string,
  campaignGroupIds: number[],
  targetGroupId: number
): Promise<void> => {
  const url = `deals/${dealId}/marketing/campaign_performance_tracker/campaign_groups`;

  await api.patchJson(ApiTarget.V1, url, {
    campaign_group_ids: campaignGroupIds,
    target_group_id: targetGroupId,
  });
};

export const archiveGroup = async (
  dealId: string,
  groupId: number,
  winnerId: number
): Promise<void> => {
  const url = `deals/${dealId}/marketing/campaign_performance_tracker/groups/${groupId}/archive`;
  const body = {campaign_group_winner_id: winnerId};
  await api.patchJson(ApiTarget.V1, url, body);
};

export const unarchiveGroup = async (
  dealId: string,
  groupId: number
): Promise<void> => {
  const url = `deals/${dealId}/marketing/campaign_performance_tracker/groups/${groupId}`;
  await api.patchJson(ApiTarget.V1, url, {
    status: GroupStatuses.ACTIVE,
  });
};

export const updateGroup = async (
  dealId: string,
  groupId: number,
  payload: GroupPayload
): Promise<void> => {
  const url = `deals/${dealId}/marketing/campaign_performance_tracker/groups/${groupId}`;
  await api.patchJson(ApiTarget.V1, url, payload);
};

export const cptTabItems: TabItem[] = [
  {
    title: 'CPT',
    value: 'cpt',
  },
];

type TestType = {
  label: string;
  value: string;
};

export const getTestTypeLabel = (testType: string) => {
  return testTypes.find(type => type.value === testType)?.label ?? testType;
};

export const getTestCategoryLabel = (testCategory: string): string => {
  const labels: Record<string, string> = {
    campaign_name: 'Campaign Name',
    ad_set_group_name: 'Ad Set/Group Name',
    ad_name: 'Ad Name',
    creative_theme: 'Creative Theme (Ad Set)',
    creative_theme_ad: 'Creative Theme (Ad)',
  };
  return labels[testCategory] || testCategory;
};

export const getPlatforms = async (
  dealId: string,
  startDate: string,
  endDate: string,
  issuerId?: string,
  signal?: AbortSignal
): Promise<string[]> => {
  const dateFilters = buildDateFilter(startDate, endDate);
  const queryParams = new URLSearchParams({
    filters: JSON.stringify(dateFilters),
  });

  if (issuerId) {
    queryParams.append('issuer_id', issuerId);
  }

  const url = `deals/${dealId}/marketing/cpt/platforms?${queryParams.toString()}`;
  const data = await api.getJson<PlatformResponse>(ApiTarget.V1, url, {signal});

  if (!data.platforms) {
    throw new Error('Failed to fetch platforms for given date range');
  }

  return data.platforms;
};

export const testTypes: TestType[] = [
  {label: 'Creative asset', value: 'creative_asset'},
  {label: 'Video', value: 'video'},
  {label: 'Copy', value: 'copy'},
  {label: 'Image', value: 'image'},
  {label: 'Campaign settings (Bid Strategy)', value: 'campaign_settings'},
  {label: 'Audience', value: 'audience'},
  {label: 'Placement', value: 'placement'},
];

const validTestTypes = new Set(testTypes.map(type => type.value));

export const createImportAsGroupSchema = () =>
  yup.object({
    name: yup
      .string()
      .label('Group name')
      .required('Group name is required')
      .trim()
      .min(1, 'Group name must not be empty'),
    testType: yup
      .string()
      .label('Test type')
      .required('Test type is required')
      .test(
        'valid-group-type',
        'Test type is invalid',
        testType => !testType || validTestTypes.has(testType)
      ),
    startDate: yup
      .string()
      .label('Start date')
      .required('Start date is required')
      .test('valid-date', 'Start date must be a valid date', v => {
        if (!v) return true;
        return DateTime.fromISO(v).isValid;
      }),
    endDate: yup
      .string()
      .label('End date')
      .required('End date is required')
      .test('valid-date', 'End date must be a valid date', v => {
        if (!v) return true;
        return DateTime.fromISO(v).isValid;
      })
      .test(
        'end-on-or-after-start',
        'End date must be on or after start date',
        function (end) {
          const {startDate} = this.parent;
          if (!startDate || !end) return true;
          return (
            DateTime.fromISO(end).isValid &&
            DateTime.fromISO(startDate).isValid &&
            DateTime.fromISO(end) >= DateTime.fromISO(startDate)
          );
        }
      ),
  });

export const creativeLevels = [
  {
    key: 'campaign_name',
    label: getTestCategoryLabel('campaign_name'),
  },
  {
    key: 'ad_set_group_name',
    label: getTestCategoryLabel('ad_set_group_name'),
  },
  {
    key: 'ad_name',
    label: getTestCategoryLabel('ad_name'),
  },
  {
    key: 'creative_theme',
    label: getTestCategoryLabel('creative_theme'),
  },
  {
    key: 'creative_theme_ad',
    label: getTestCategoryLabel('creative_theme_ad'),
  },
];

/**
 * Transforms group data from API format to frontend format
 * API returns: { id, name, start_date, end_date, test_type }
 * Frontend needs: { group_id, group_name, group_start_date, group_end_date, test_type }
 */
const transformGroupData = (group: GroupApiItem): GroupRowData => ({
  group_id: group.id,
  group_name: group.name,
  group_start_date: group.start_date,
  group_end_date: group.end_date,
  test_type: group.test_type,
  status: group.status,
  winner: group.winner,
  test_category: group.test_category,
  hypothesis: group.hypothesis,
});

export const buildFormattedOptionalFilters = (
  tableFilters: TableFilter[]
): CptFilterItem[] => {
  return tableFilters.map(tableFilter => ({
    field: tableFilter.filter.value,
    field_type: tableFilter.filter.type,
    connector: tableFilter.connector,
    conditions: tableFilter.conditions.map(condition => ({
      condition: condition.condition,
      value: condition.value,
    })),
  }));
};

export const buildCptFiltersArray = (
  startDate: string,
  endDate: string,
  issuerId: string,
  status?: GroupStatuses,
  optionalFilters: TableFilter[] = []
): CptFilterItem[] => {
  // Mandatory filters
  const baseFilters: CptFilterItem[] = [
    {
      field: 'date',
      field_type: FilterType.STRING,
      connector: AvailableConnectors.AND,
      conditions: [
        {condition: FilterCondition.GREATER_THAN_OR_EQUAL, value: startDate},
        {condition: FilterCondition.LESS_THAN_OR_EQUAL, value: endDate},
      ],
    },
    {
      field: 'issuer_id',
      field_type: FilterType.STRING,
      connector: AvailableConnectors.AND,
      conditions: [{condition: FilterCondition.EQUALS, value: issuerId}],
    },
    {
      field: 'status',
      field_type: FilterType.STRING,
      connector: AvailableConnectors.AND,
      conditions: [
        {condition: FilterCondition.EQUALS, value: (status as string) ?? null},
      ],
    },
  ];

  // Convert and append all optional filters (test_type, platform, etc.)
  return [...baseFilters, ...buildFormattedOptionalFilters(optionalFilters)];
};

/**
 * Helper to build the API URL for grouped campaigns
 */
const buildGroupedCampaignsUrl = (
  dealId: string,
  filters: CptFilterItem[],
  groupKeys: (string | number)[],
  sortField?: string,
  sortDirection?: 'asc' | 'desc'
): string => {
  const queryParams = new URLSearchParams();
  queryParams.append('filters', JSON.stringify(filters));

  groupKeys.forEach(key => {
    queryParams.append('group_keys[]', String(key));
  });

  if (sortField) {
    queryParams.append('sort_field', sortField);
  }
  if (sortDirection) {
    queryParams.append('sort_order', sortDirection);
  }

  return `deals/${dealId}/marketing/campaign_performance_tracker/groups?${queryParams.toString()}`;
};

export const fetchGroupedCampaigns = async (
  params: GroupedCampaignsApiParams
): Promise<GroupedCampaignsApiResponse> => {
  const {
    dealId,
    startDate,
    endDate,
    issuerId,
    groupKeys,
    sortField,
    sortDirection,
    status,
    optionalFilters,
  } = params;

  const filters = buildCptFiltersArray(
    startDate,
    endDate,
    issuerId,
    status as GroupStatuses,
    optionalFilters || []
  );
  const url = buildGroupedCampaignsUrl(
    dealId,
    filters,
    groupKeys,
    sortField,
    sortDirection
  );

  const data = await api.getJson<(GroupApiItem | CampaignRowData)[]>(
    ApiTarget.V1,
    url
  );
  const rawData = Array.isArray(data) ? data : [];

  // Root level (groupKeys empty): transform groups and add virtual groupless entry at start
  if (groupKeys.length === 0) {
    const transformedGroups = rawData.map(item =>
      transformGroupData(item as GroupApiItem)
    );

    // Add virtual groupless entry at the start, but NOT in archived view
    // (ungrouped campaigns cannot be archived, so they shouldn't appear in Archived Tests tab)
    // AG Grid will fetch its children when expanded via groupKeys: ['']
    const isArchivedView = status === GroupStatuses.ARCHIVED;

    if (isArchivedView) {
      return {
        rowData: transformedGroups,
        rowCount: transformedGroups.length,
      };
    }

    const virtualGrouplessEntry: GroupRowData = {
      group_id: '',
      group_name: null,
      group_start_date: null,
      group_end_date: null,
      test_type: null,
      status: null,
      winner: null,
      test_category: null,
      hypothesis: null,
    };

    const rowData = [virtualGrouplessEntry, ...transformedGroups];

    return {
      rowData,
      rowCount: rowData.length,
    };
  }

  // Non-root level: return campaigns as-is
  return {
    rowData: rawData as CampaignRowData[],
    rowCount: rawData.length,
  };
};

export const fetchGroupedCampaignsWithErrorHandling = async (
  params: GroupedCampaignsApiParams
): Promise<GroupedCampaignsApiResponse> => {
  try {
    return await fetchGroupedCampaigns(params);
  } catch (error) {
    console.error(error);
    return {rowData: [], rowCount: 0};
  }
};
