import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {DynamicBlocksResponse} from 'Types/dynamicBlocks';

export const fetchDynamicBlocks = async (params: {
  companyId?: number | null;
  dealId?: number | null;
  view?: string;
}): Promise<DynamicBlocksResponse> => {
  const searchParams = new URLSearchParams();
  if (params.companyId !== undefined && params.companyId !== null)
    searchParams.set('company_id', String(params.companyId));
  if (params.dealId !== undefined && params.dealId !== null)
    searchParams.set('deal_id', String(params.dealId));
  if (params.view) searchParams.set('view', params.view);
  return await api.getJson(
    ApiTarget.Internal,
    `dynamic_blocks?${searchParams}`
  );
};
