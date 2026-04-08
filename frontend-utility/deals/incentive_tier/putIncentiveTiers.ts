import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {snakeCaseKeys} from 'Utility/commons/transformKeys';

export const putIncentiveTier = async (dealId: number, tier: IncentiveTier) => {
  const response = await api.putJson(
    ApiTarget.V1,
    `deals/${dealId}/incentive_tiers/${tier.id}`,
    {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(snakeCaseKeys(tier)),
    }
  );
  return response;
};
