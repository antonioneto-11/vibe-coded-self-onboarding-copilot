import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {camelizeKeys} from 'Utility/commons/transformKeys';
import type {CodeUsage} from 'Store/deals/incentiveTiers/codeUsageStore';

export const getCodeUsage = async (dealId: number): Promise<CodeUsage> => {
  try {
    const response = await api.getJson<CodeUsage>(
      ApiTarget.V1,
      `deals/${dealId}/incentive_tiers/code_usage`
    );
    return camelizeKeys(response);
  } catch (_error) {
    throw new Error('Something went wrong fetching code usage.');
  }
};
