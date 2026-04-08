import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {snakeCaseKeys} from 'Utility/commons/transformKeys';

export const postIncentiveTier = async (
  dealId: number,
  tier: IncentiveTier
) => {
  const response = await api.postJson(
    ApiTarget.V1,
    `deals/${dealId}/incentive_tiers`,
    snakeCaseKeys(tier)
  );

  return response;
};
