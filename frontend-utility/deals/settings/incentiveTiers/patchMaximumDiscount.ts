import {ApiTarget} from 'Types/api';
import api from 'Utility/api';

export const patchMaximumDiscount = async (
  dealId: number,
  maximumDiscountPercentage: number
): Promise<{message: string}> => {
  const response = await api.patchJson<{message: string}>(
    ApiTarget.V1,
    `deals/${dealId}/settings/incentive_tiers`,
    {maximum_discount_percentage: maximumDiscountPercentage}
  );

  return response;
};
