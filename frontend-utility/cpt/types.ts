import type {TableFilter} from 'Utility/agGridTable/tabFilters';
import type {IssuerOption} from 'Utility/campaignPerformanceTracker';

export type TestCategory =
  | 'ad_name'
  | 'ad_set_group_name'
  | 'campaign_name'
  | 'creative_theme'
  | 'creative_theme_ad';
export type TestType =
  | 'creative_asset'
  | 'video'
  | 'copy'
  | 'image'
  | 'campaign_settings'
  | 'audience'
  | 'placement';

export type CampaignData = {
  id: number;
  group_entity_value: string;
  platform: string;
  spend: number;
  grouping_entity_platform?: string; // Populated when grouping by ad_name, creative_theme, or creative_theme_ad
};

export type CampaignResponse = {
  rowData: CampaignData[];
  rowCount: number;
};

export type FetchCampaignPayload = {
  start_row: number;
  end_row: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  sort_model: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  row_group_cols: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  group_keys: any[];
};

// Grouped Campaigns Types
export type GroupedCampaignData = {
  id: number;
  group_id: number | string;
  group_name: string;
  group_start_date: string;
  group_end_date: string;
  test_type: TestType;
  test_category: string; // 'ad_name', 'ad_set_group_name', or 'campaign_name'
  group_entity_value: string; // Campaign Name, Ad Set/Group Name, or Ad Name
  platform: string;
  spend: number;
  tofu_roas: number;
  funded_roas: number;
  funded_roas_pixel: number;
  funded: number;
  cp_click: number;
  cp_start: number;
  cp_tofu: number;
  cp_funded: number;
  cp_funded_pixel: number;
  starts: number;
  campaign_group_id: number;
  tofu: number;
  tofu_usd: number;
  funded_usd: number;
  pixel_funded: number;
  pixel_funded_usd: number;
  impressions: number;
  traffic: number;
  cp_impressions: number;
  cr_starts: number;
  cr_tofu: number;
  cr_funded: number;
};

export type GroupInfo = {
  group_id: number;
  group_name: string;
  test_type: TestType;
};

export type GroupedCampaignResponse = {
  rowData: GroupedCampaignData[];
  rowCount: number;
};

export type FetchGroupedCampaignPayload = {
  start_row: number;
  end_row: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  sort_model: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  row_group_cols: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  group_keys: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  filter_model?: any;
};

export type GroupedCampaignsFilters = {
  dealId: string;
  startDate: string;
  endDate: string;
  issuerId: string;
  status?: string | null;
  optionalFilters?: TableFilter[];
};

export type GroupedCampaignsApiParams = {
  dealId: string;
  startDate: string;
  endDate: string;
  issuerId: string;
  status?: string | null;
  optionalFilters?: TableFilter[];
  groupKeys: (string | number)[];
  sortField?: string;
  sortDirection?: 'asc' | 'desc';
};

export type GroupRowData = {
  group_id: string | null;
  group_name: string | null;
  group_start_date: string | null;
  group_end_date: string | null;
  test_type: TestType | null;
  status: string | null;
  winner: string | null;
  test_category: string | null;
  hypothesis: string | null;
};

export type CampaignRowData = {
  group_id: string | null;
  group_name: string | null;
  start_date: string | null;
  end_date: string | null;
  test_type: TestType | null;
  campaign_group_id: string;
  entity_value: string; // Original database value (AD_NAME_PLATFORM for ad_name) - use for creating groups
  group_entity_value: string; // Display value (AD_NAME for ad_name) - use for display
  platform: string;
  creative_url: string;
  spend: string;
  funded: string;
  starts: string;
  tofu: string;
  tofu_usd: string;
  funded_usd: string;
  pixel_funded: string;
  pixel_funded_usd: string;
  impressions: string;
  traffic: string;
  ctr: string;
  tofu_roas: string;
  funded_roas: string;
  funded_roas_pixel: string;
  cp_click: string;
  cp_start: string;
  cp_tofu: string;
  cp_funded: string;
  cp_funded_pixel: string;
  cp_impressions: string;
  cr_starts: string;
  cr_tofu: string;
  cr_funded: string;
};

export type GroupedCampaignsApiResponse = {
  rowData: (GroupRowData | CampaignRowData)[];
  rowCount: number;
};

export type GroupPayload = {
  name: string;
  test_type: TestType;
  start_date: string;
  end_date: string;
  hypothesis?: string;
};

export type CreateCampaignGroupsPayload = {
  group_id: string | null;
  entity_value_list: string[];
  test_category: TestCategory;
};

export type GroupResponse = {
  id: string;
};

export type CampaignGroupsResponse = {
  inserted_count: number;
};

export type GroupType = {
  label: string;
  value: string;
};

export type GroupDataInputs = {
  name: string;
  testType: string;
  startDate: string;
  endDate: string;
  hypothesis: string;
};

// Group API response item (before transformation)
export type GroupApiItem = {
  id: string;
  name: string;
  start_date: string;
  end_date: string;
  test_type: TestType;
  test_category: string;
  status: string;
  winner: string | null;
  hypothesis: string | null;
};

// CPT Filter types (used for building API filter parameters)
export type CptFilterCondition = {
  condition: string;
  value: string;
};

export type CptFilterConfig = {
  filterGroups: CptFilterItem[];
  groupConnector: string;
};

export type CptFilterItem = {
  field: string;
  field_type: string;
  connector: string;
  conditions: CptFilterCondition[];
};

// Import Campaigns Types
export type GroupingColumn =
  | 'ad_name'
  | 'ad_set_group_name'
  | 'campaign_name'
  | 'creative_theme'
  | 'creative_theme_ad';

export type ImportCampaignsFilters = {
  dealId: string;
  startDate: string;
  endDate: string;
  issuerId: string;
  groupingColumn: GroupingColumn;
  searchText?: string;
  optionalFilters?: TableFilter[];
};

export type ImportCampaignsApiParams = ImportCampaignsFilters & {
  sortField?: string;
  sortDirection?: 'asc' | 'desc';
};

export type ImportableCampaign = {
  grouping_value: string;
  platform: string;
  spend: number;
  grouping_entity_platform?: string; // Populated when grouping by ad_name, creative_theme, or creative_theme_ad
};

export type ImportCampaignsApiResponse = {
  rowData: ImportableCampaign[];
  rowCount: number;
};

// Move to Group Types
export type MoveToGroupItem = {
  id: string;
  name: string;
  test_type: TestType;
  test_category: string;
};

// Import Campaign Flow Store State
export enum ImportCampaignFlowStep {
  CLOSED = 'closed',
  IMPORT_MODAL = 'importModal',
  CREATE_GROUP_MODAL = 'createGroupModal',
}

export enum GroupStatuses {
  ACTIVE = 'active',
  ARCHIVED = 'archived',
  ALL = null,
}

export type ImportCampaignFlowState = {
  step: ImportCampaignFlowStep;
  selectedIssuer: string | null;
  selectedIssuerLabel: string | null;
  selectedCreativeLevel: TestCategory | null;
  selectedRows: string[];
  startDate: string;
  endDate: string;
  dateLabel: string;
  issuersList: IssuerOption[];
  isLoadingIssuers: boolean;
  searchText: string;
};

export type SelectedCampaignRow = {
  campaignGroupId?: number;
  testCategory?: string;
  entityValue?: string; // Original database value - use for creating groups
  groupEntityValue?: string; // Display value - for reference
};

export type CPTTableFilters = {
  startDate: string;
  endDate: string;
  issuerId: string | null;
  status: string;
  testTypes: TableFilter[];
};

export type CompareCardMetricConfig = {
  label: string;
  key: keyof CampaignRowData;
  type: 'currency' | 'numeric' | 'percentage';
};

// ---------- Flexible filter builder types ----------

export interface FilterGroupCondition {
  id: string;
  field: string | null;
  operator: string | null;
  value: string | [string, string] | null;
}

export interface FilterGroup {
  id: string;
  phase: 'where' | 'having';
  connector: 'OR';
  conditions: FilterGroupCondition[];
  /** True until Apply is clicked for the first time */
  isNew: boolean;
  /** True when an applied group has unsaved edits (set on any condition mutation, cleared on Apply/Cancel) */
  isDirty: boolean;
}

export const OPERATOR_LABELS: Record<string, string> = {
  equals: 'equals',
  not_equals: 'not equals',
  contains: 'contains',
  not_contains: 'does not contain',
  starts_with: 'starts with',
  ends_with: 'ends with',
  gt: 'greater than',
  gte: 'greater than or equal',
  lt: 'less than',
  lte: 'less than or equal',
  between: 'between',
  is_null: 'is null',
  is_not_null: 'is not null',
};

export const isConditionComplete = (c: FilterGroupCondition): boolean => {
  if (!c.field || !c.operator) return false;
  if (c.operator === 'is_null' || c.operator === 'is_not_null') return true;
  if (c.operator === 'between') {
    return (
      Array.isArray(c.value) &&
      c.value[0] !== null &&
      c.value[0] !== '' &&
      c.value[1] !== null &&
      c.value[1] !== ''
    );
  }
  return c.value !== null && c.value !== '';
};
