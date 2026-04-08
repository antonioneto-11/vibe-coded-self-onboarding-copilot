import {ApiTarget} from 'Types/api';
import api from 'Utility/api';

export const deleteIncentiveTier = async (
  incentiveTierId: number,
  dealId: number
): Promise<boolean> => {
  try {
    const response = await api.delete(
      ApiTarget.V1,
      `deals/${dealId}/incentive_tiers/${incentiveTierId}`
    );

    if (!response.ok) {
      throw new Error('Server Error');
    }

    return true;
  } catch (error) {
    console.error('Error deleting incentive tier:', error);
    return false;
  }
};
