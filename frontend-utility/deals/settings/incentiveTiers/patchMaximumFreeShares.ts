import {ApiTarget} from 'Types/api';
import api from 'Utility/api';

export const patchMaximumFreeShares = async (
  dealId: number,
  maximumFreeshares: number,
  allowExistingFreeshares: boolean
): Promise<{message: string}> => {
  const response = await api.patchJson<{message: string}>(
    ApiTarget.V1,
    `deals/${dealId}/settings/incentive_tiers`,
    {
      maximum_free_shares: maximumFreeshares,
      allow_existing_free_shares: allowExistingFreeshares,
    }
  );

  return response;
};
