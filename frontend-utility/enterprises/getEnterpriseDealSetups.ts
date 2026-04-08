import internalApi from 'Utility/internalApi';
import {get} from 'svelte/store';
import type {
  EnterpriseDeal,
  PaginatedEnterpriseDealsResponse,
} from 'Store/enterpriseStore';
import {currentEnterpriseId} from 'Store/enterpriseStore';

let abortController = new AbortController();

export const getEnterpriseDealSetups = async (
  page = 0,
  pageSize = 10,
  searchString = ''
): Promise<PaginatedEnterpriseDealsResponse> => {
  abortController.abort();
  abortController = new AbortController();

  const response = await internalApi.get(
    `enterprises/${get(currentEnterpriseId)}/dashboard/deal_setups?page=${
      page + 1
    }&per_page=${pageSize}&search_string=${searchString}`,
    {
      signal: abortController.signal,
    }
  );
  const data: EnterpriseDeal[] = await response.json();

  const mappedData = data.map((deal: EnterpriseDeal) => ({
    id: deal.id,
    title: deal.title || '',
    state: deal.state,
    enterpriseRole: deal.enterpriseRole || '-',
    currencySymbol: deal.currencySymbol,
    currency: deal.currency || '',
    securityType: deal.securityType || '',
    pricePerSecurity: deal.pricePerSecurity || '',
    issuer: {name: deal.issuer?.name || '-'},
    investorsTotal: 0,
    amountSubscribed: 0,
  }));

  return {
    data: mappedData,
    page: Number(response.headers?.get('x-page') || 0) - 1,
    rowsCount: Number(response.headers?.get('x-total') || 0),
  };
};
