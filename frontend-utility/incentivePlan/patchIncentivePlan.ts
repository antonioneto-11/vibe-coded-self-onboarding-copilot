import api, {HttpStatusCodes} from 'Utility/api';
import {
  mapIncentivePlanPayload,
  mapIncentivePlanResponse,
} from 'Utility/incentivePlan/mappings';
import {ApiTarget} from 'Types/api';
import type {IncentivePlanData} from 'Types/incentivePlan/incentiveTypes';

export const patchIncentivePlan = async (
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

  const response = await api.patch(
    ApiTarget.V1,
    `deals/${dealId}/incentive_plans/${incentive_plan.id}`,
    payload
  );

  const bodyHasContent = HttpStatusCodes.NO_CONTENT !== response.status;
  const body = bodyHasContent ? await response.json() : null;

  if (response?.ok) {
    if (!bodyHasContent) return null;

    return mapIncentivePlanResponse(body);
  } else {
    const errorMessage = Array.isArray(body.error)
      ? body.error.join('\n')
      : body
        ? body.error
        : 'Server Error';

    throw new Error(errorMessage);
  }
};
