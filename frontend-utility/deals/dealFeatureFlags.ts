import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {DealFeatureFlags} from 'Types/deals/dealFeatureFlags';

export const fetchDealFeatureFlags = async (
  dealId: number
): Promise<DealFeatureFlags> => {
  return await api.getJson(ApiTarget.V1, `deals/${dealId}/feature_flags`);
};
