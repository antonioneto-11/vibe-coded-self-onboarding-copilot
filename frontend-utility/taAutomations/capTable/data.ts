import {snakeCase} from 'lodash';
import {ApiTarget} from 'Types/api';
import type {TableFilter} from 'Utility/agGridTable/tabFilters';
import api from 'Utility/api';
import {camelizeKeys, snakeCaseKeys} from 'Utility/commons/transformKeys';
import type {
  CapTableData,
  CapTableParams,
  CapTableResponse,
  ColumnDefinitionGroups,
  FilterOptionsResponse,
  InvestorRow,
  InvestorRowResponse,
  SummaryResponse,
  SummaryRow,
} from 'Utility/taAutomations/capTable/types';

export const investorProfileType: Record<number, string> = {
  0: 'Individual',
  1: 'Joint',
  2: 'Corporation',
  3: 'Trust',
  4: 'Managed',
};

const investorRowFactory = (data: InvestorRowResponse): InvestorRow => {
  return {
    name: data.name,
    email: data.email,
    phone: data.phone_number,
    profileType: investorProfileType[data.profile_type],
    deals: JSON.parse(data.deals),
    securityType: data.security_type,
    numberOfSecurities: data.number_of_securities,
    investmentAmount: data.investment_amount,
    location: data.location,
  };
};

const buildCapTableQuery = (params: CapTableParams = {}): URLSearchParams => {
  const queryParams = new URLSearchParams();
  const snakeCaseParams = snakeCaseKeys(params);
  let filterParams = [];

  if (params.filters) {
    filterParams = buildFiltersQuery(params.filters);
  }

  Object.entries(snakeCaseParams).forEach(([key, value]) => {
    if (key === 'filters') {
      if (filterParams.length > 0) {
        queryParams.append(key, JSON.stringify(filterParams));
      }
    } else {
      queryParams.append(key, String(value));
    }
  });

  return queryParams;
};

const buildFiltersQuery = (filters: TableFilter[]) => {
  return filters
    .filter(filter => filter.conditions.length > 0)
    .map(filter => ({
      field: snakeCase(filter.filter.value),
      field_type: filter.filter.type,
      connector: filter.connector,
      conditions: filter.conditions,
    }));
};

export const getCapTableColumnDefs = async (
  companyId: string
): Promise<ColumnDefinitionGroups> => {
  const columnDefinitionGroups = await api.getJson<ColumnDefinitionGroups>(
    ApiTarget.V1,
    `transfer_agent/companies/${companyId}/cap_table/column_definitions`
  );

  return camelizeKeys(columnDefinitionGroups) as ColumnDefinitionGroups;
};

export const getCapTableData = async (
  companyId: string,
  params?: {
    page?: number;
    perPage?: number;
    sortField?: string;
    sortOrder?: string;
    searchText?: string;
    filters?: TableFilter[];
  }
): Promise<CapTableData> => {
  const queryParams = buildCapTableQuery(params);

  const url = `transfer_agent/companies/${companyId}/cap_table?${queryParams.toString()}`;

  const data = await api.getJson<CapTableResponse>(ApiTarget.V1, url);

  return {
    rows: (data.rows as InvestorRowResponse[]).map(investorRowFactory),
    rowsCount: data.rowsCount,
  };
};

export const getCapTableSummaryFooter = async (
  companyId: string,
  params: CapTableParams
): Promise<SummaryRow | null> => {
  const queryParams = buildCapTableQuery(
    snakeCaseKeys(params ?? {}) as CapTableParams
  );

  const response = await api.getJson<SummaryResponse>(
    ApiTarget.V1,
    `transfer_agent/companies/${companyId}/cap_table/summary?${queryParams.toString()}`
  );

  const summaryFooter = {
    name: response.investor_profiles_count,
    deals: response.deals_count,
    securityType: response.security_type,
    numberOfSecurities: response.number_of_securities,
    investmentAmount: response.investment_amount,
  };

  return summaryFooter as SummaryRow;
};

export const getSecurityTypeOptions = async (
  companyId: string
): Promise<string[]> => {
  const response = await api.getJson<FilterOptionsResponse>(
    ApiTarget.V1,
    `transfer_agent/companies/${companyId}/cap_table/security_types`
  );

  return response.security_types;
};

export const getDealTitles = async (companyId: string): Promise<string[]> => {
  const response = await api.getJson<FilterOptionsResponse>(
    ApiTarget.V1,
    `transfer_agent/companies/${companyId}/cap_table/deal_titles`
  );

  return response.deal_titles;
};

export const getCapTableExport = async (companyId: string, userId: number) => {
  const response = await api.getJson<boolean>(
    ApiTarget.V1,
    `transfer_agent/companies/${companyId}/cap_table/exports?exporter_id=${userId}`
  );

  return response;
};

export const getShareholderReport = async (
  companyId: string
): Promise<{downloadUrl: string}> => {
  const response = await api.postJson<{downloadUrl: string}>(
    ApiTarget.V1,
    `transfer_agent/companies/${companyId}/cap_table/generate_shareholder_report`,
    {}
  );

  return response;
};
