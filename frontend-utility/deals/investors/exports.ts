import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {originURL} from 'Utility/fetchAuth';
import type {AdvancedFilterModel} from 'ag-grid-community';
import {
  createFilterParser,
  buildApiFilterObject,
} from 'Catalyst/components/Table/ContextComponents/utils/filters';
import {investorsFilterDefs} from '../investments/filterDefs';

// Types for list exports response
export interface ExportFile {
  id: number;
  filename: string;
  download_url: string;
}

export interface RelatedEntity {
  type: 'Deal' | 'Company';
  id: number;
  title: string;
}

export interface ExportListItem {
  id: number;
  title: string;
  state: 'processing' | 'complete' | 'failed';
  data_requested: string;
  created_at: string;
  download_url: string | null;
  files: ExportFile[];
}

export interface GroupedExport {
  related: RelatedEntity;
  exports: ExportListItem[];
}

export interface ExportListResponse {
  exports: ExportListItem[];
  grouped_exports: GroupedExport[];
  pagination: {
    has_more: boolean;
    current_page: number;
  };
}

export type ExportType =
  | 'excel_reduced'
  | 'excel_transactions'
  | 'f1'
  | 'pdf_docs'
  | 'compressed_docs'
  | 'transfer_agent'
  | 'disbursement_report';

export const FILTERABLE_EXPORT_TYPES: ExportType[] = [
  'excel_reduced',
  'transfer_agent',
  'f1',
];

export interface ExportOption {
  label: string;
  dataRequested: ExportType;
  title: string;
  badgeLabel: string;
}

export interface CreateExportResponse {
  id: number;
  message: string;
  redirect_url: string;
}

const parseAdvancedFilterModel = createFilterParser(investorsFilterDefs);

/**
 * Builds filter parameters for POST requests (JSON body).
 * Only applies to export types that support filtering.
 *
 * @param advancedFilterModel - The AG Grid advanced filter model from gridApi.getAdvancedFilterModel()
 * @param dataRequested - The export type being requested
 * @returns Plain object with filter parameter names and values
 */
function buildFilterParamsForBody(
  advancedFilterModel: AdvancedFilterModel | null | undefined,
  dataRequested: ExportType
): Record<string, string | number> {
  if (
    !advancedFilterModel ||
    !FILTERABLE_EXPORT_TYPES.includes(dataRequested)
  ) {
    return {};
  }

  const parsedFilters = parseAdvancedFilterModel(advancedFilterModel);
  return buildApiFilterObject(parsedFilters, investorsFilterDefs);
}

export const createExport = async (
  dealId: number,
  dataRequested: ExportType,
  title: string,
  advancedFilterModel?: AdvancedFilterModel | null
): Promise<CreateExportResponse> => {
  const filterParams = buildFilterParamsForBody(
    advancedFilterModel,
    dataRequested
  );

  const response = await api.postJson<CreateExportResponse>(
    ApiTarget.V1,
    `deals/${dealId}/exports`,
    {
      data_requested: dataRequested,
      title,
      ...filterParams,
    }
  );
  return response;
};

/**
 * Navigate to the exports page.
 * @deprecated Use ExportsModal component instead
 */
export const navigateToExports = (target = '/exports'): void => {
  window.location.assign(`${originURL}${target}`);
};

/**
 * Fetch the list of exports for the current user.
 * Returns exports grouped by their related entity (Deal/Company).
 * Uses the Grape API with Bearer token authentication.
 *
 * @param search - Optional search term to filter exports by title or ID
 * @param dealId - Optional deal ID to filter exports to a specific deal
 */
export const fetchExports = async (
  search?: string,
  dealId?: number
): Promise<ExportListResponse> => {
  const params = new URLSearchParams();
  if (search) params.append('search', search);
  if (dealId) params.append('deal_id', String(dealId));
  const queryString = params.toString();
  return api.getJson<ExportListResponse>(
    ApiTarget.V1,
    `exports${queryString ? `?${queryString}` : ''}`
  );
};

/**
 * Delete an export by its ID.
 * Uses the Grape API with Bearer token authentication.
 */
export const deleteExport = async (exportId: number): Promise<void> => {
  await api.deleteJson(ApiTarget.V1, `exports/${exportId}`);
};

export const EXPORTS: ExportOption[] = [
  {
    label: 'Investor table export',
    dataRequested: 'excel_reduced',
    title: 'Investor table export',
    badgeLabel: 'XLSX',
  },
  {
    label: 'Transaction export',
    dataRequested: 'excel_transactions',
    title: 'Transaction export',
    badgeLabel: 'XLSX',
  },
  {
    label: 'Registration details',
    dataRequested: 'transfer_agent',
    title: 'Registration details',
    badgeLabel: 'XLSX',
  },
  {
    label: 'Disbursement report',
    dataRequested: 'disbursement_report',
    title: 'Disbursement report',
    badgeLabel: 'XLSX',
  },
  {
    label: '45-106F1 form .xls',
    dataRequested: 'f1',
    title: '45-106F1 Schedule 1',
    badgeLabel: 'XLSX',
  },
  {
    label: 'Signed agreements .pdf',
    dataRequested: 'pdf_docs',
    title: 'Signed agreements .pdf',
    badgeLabel: 'PDF',
  },
  {
    label: 'Signed agreements .zip',
    dataRequested: 'compressed_docs',
    title: 'Signed agreements .zip',
    badgeLabel: 'ZIP',
  },
];
