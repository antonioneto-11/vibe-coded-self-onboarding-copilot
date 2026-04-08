import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {snakeCaseKeys, camelizeKeys} from 'Utility/commons/transformKeys';
import type {AdvancedFilterModel} from 'ag-grid-community';
import {
  createFilterParser,
  buildApiQueryParams,
  buildApiFilterObject,
} from 'Catalyst/components/Table/ContextComponents/utils/filters';
import {investorsFilterDefs} from '../investments/filterDefs';

export interface BulkAction {
  action: string;
  label: string;
  helpText: string;
  eligibleCount: number;
  enabled: boolean;
  confirmationText: string;
}

export interface BulkActionResult {
  success: boolean;
  message?: string;
  error?: string;
  redirectUrl?: string;
}

// Create parser using Catalyst utilities (reusable across the app)
const parseAdvancedFilterModel = createFilterParser(investorsFilterDefs);

/**
 * Builds filter parameters for GET requests (query string).
 * Uses the same filter utilities as the investments endpoint (datasource.ts).
 *
 * @param advancedFilterModel - The AG Grid advanced filter model from gridApi.getAdvancedFilterModel()
 * @returns URLSearchParams for appending to URL
 */
function buildFilterParamsForQuery(
  advancedFilterModel?: AdvancedFilterModel | null
): URLSearchParams {
  if (!advancedFilterModel) return new URLSearchParams();

  // Parse the advanced filter model using Catalyst utilities
  const parsedFilters = parseAdvancedFilterModel(advancedFilterModel);

  // Build API query params using Catalyst utilities (same as investments endpoint)
  return buildApiQueryParams(parsedFilters, investorsFilterDefs);
}

/**
 * Builds filter parameters for POST requests (JSON body).
 * Uses the same filter utilities as the investments endpoint (datasource.ts).
 *
 * @param advancedFilterModel - The AG Grid advanced filter model from gridApi.getAdvancedFilterModel()
 * @returns Plain object with filter parameter names and values
 */
function buildFilterParamsForBody(
  advancedFilterModel?: AdvancedFilterModel | null
): Record<string, string | number> {
  if (!advancedFilterModel) return {};

  // Parse the advanced filter model using Catalyst utilities
  const parsedFilters = parseAdvancedFilterModel(advancedFilterModel);

  // Build API filter object using Catalyst utilities (no URL encoding)
  return buildApiFilterObject(parsedFilters, investorsFilterDefs);
}

export const fetchAvailableBulkActions = async (
  dealId: number,
  investorIds?: string[],
  selectAll?: boolean,
  advancedFilterModel?: AdvancedFilterModel | null,
  excludedIds?: string[]
): Promise<BulkAction[]> => {
  const params = new URLSearchParams();

  if (selectAll) {
    // Build query params directly using URLSearchParams (for GET request)
    const filterParams = buildFilterParamsForQuery(advancedFilterModel);

    params.set('select_all', 'true');
    filterParams.forEach((value, key) => {
      params.set(key, value);
    });

    if (excludedIds?.length) {
      excludedIds.forEach(id => params.append('excluded_ids[]', id));
    }
  } else if (investorIds) {
    investorIds.forEach(id => params.append('investor_ids[]', id));
  }

  const data = await api.getJson<BulkAction[]>(
    ApiTarget.V1,
    `deals/${dealId}/investors/bulk_actions/available?${params}`
  );

  return camelizeKeys(data);
};

export const performBulkAction = async (
  dealId: number,
  actionName: string,
  investorIds?: string[],
  selectAll?: boolean,
  advancedFilterModel?: AdvancedFilterModel | null,
  excludedIds?: string[]
): Promise<BulkActionResult> => {
  const requestBody: Record<string, unknown> = {actionName};

  if (selectAll) {
    requestBody.select_all = true;
    // Build filter object directly (no URL encoding needed for JSON body)
    Object.assign(requestBody, buildFilterParamsForBody(advancedFilterModel));

    if (excludedIds?.length) {
      requestBody.excluded_ids = excludedIds;
    }
  } else if (investorIds) {
    requestBody.investorIds = investorIds;
  }

  const response = await api.postJson<BulkActionResult>(
    ApiTarget.V1,
    `deals/${dealId}/investors/bulk_actions/perform`,
    snakeCaseKeys(requestBody)
  );

  return camelizeKeys(response);
};
