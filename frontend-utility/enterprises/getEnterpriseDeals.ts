import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {get} from 'svelte/store';
import type {
  EnterpriseDeal,
  PaginatedEnterpriseDealsResponse,
} from 'Store/enterpriseStore';
import {currentEnterpriseId} from 'Store/enterpriseStore';
import type {AnlyticsResponse} from 'Store/enterpriseStore';

let abortController = new AbortController();

export const getEnterpriseDeals = async (
  page = 0,
  pageSize = 10,
  searchString = '',
  sortField = '',
  sortOrder = 'asc'
): Promise<PaginatedEnterpriseDealsResponse> => {
  abortController.abort();
  abortController = new AbortController();

  let url = `enterprises/${get(currentEnterpriseId)}/dashboard/deals?page=${
    page + 1
  }&per_page=${pageSize}&search_string=${searchString}`;

  if (sortField) {
    url += `&sort_field=${sortField}&sort_order=${sortOrder}`;
  }

  const response = await api.get(ApiTarget.Internal, url, {
    signal: abortController.signal,
  });
  const data: EnterpriseDeal[] = await response.json();

  const mappedData = data.map(deal => ({
    id: deal.id,
    title: deal.title || '',
    state: deal.state,
    currencySymbol: deal.currencySymbol,
    currency: deal.currency || '',
    securityType: deal.securityType || '',
    pricePerSecurity: deal.pricePerSecurity || '',
    enterpriseRole: deal.enterpriseRole || '-',
    issuer: {name: deal.issuer?.name || '-'},
    investorsTotal: deal.investorsTotal || 0,
    amountSubscribed: deal.amountSubscribed || 0,
  }));

  return {
    data: mappedData,
    page: Number(response.headers?.get('x-page') || 0) - 1,
    rowsCount: Number(response.headers?.get('x-total') || 0),
  };
};

export const getAnalyticsObject = async (
  dashboard_key
): Promise<AnlyticsResponse> => {
  const response = await api.get(
    ApiTarget.Internal,
    `enterprises/${get(
      currentEnterpriseId
    )}/dashboard/analytics_dashboard_info?dashboard_key=${dashboard_key}`
  );
  const data = await response.json();

  return data;
};
