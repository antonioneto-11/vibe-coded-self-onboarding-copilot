import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {Deal} from 'Types/deals/deals';

export const fetchDeal = async (dealId: number): Promise<Deal> => {
  return await api.getJson(ApiTarget.V1, `deals/${dealId}`);
};
