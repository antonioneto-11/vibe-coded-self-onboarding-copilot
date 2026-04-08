import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {
  mapIncentivePlanPayload,
  mapIncentivePlanResponse,
} from 'Utility/incentivePlan/mappings';
import type {IncentivePlanData} from 'Types/incentivePlan/incentiveTypes';

export const postIncentivePlan = async (
  dealId: number | string,
  incentive_plan: IncentivePlanData
): Promise<IncentivePlanData> => {
  const whitelistedDomain = document.location.href;

  const payload: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      'X-DEALMAKER-DOMAIN': whitelistedDomain,
    },
    body: JSON.stringify(mapIncentivePlanPayload(incentive_plan)),
  };

  const response = await api.post(
    ApiTarget.V1,
    `deals/${dealId}/incentive_plans`,
    payload
  );

  const body = await response.json();
  if (response?.ok) {
    return mapIncentivePlanResponse(body);
  } else {
    const errorMessage = Array.isArray(body.error)
      ? body.error.join('\n')
      : body.error;
    throw new Error(errorMessage);
  }
};
