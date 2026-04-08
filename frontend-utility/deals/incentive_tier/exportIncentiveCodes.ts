import api from 'Utility/api';
import {ApiTarget} from 'Types/api';

/**
 * Exports incentive tier codes for a deal as a CSV file
 *
 * @param dealId - The ID of the deal
 * @returns A File object containing the CSV data
 *
 * @example
 * ```typescript
 * const file = await exportIncentiveCodes(123);
 * downloadFile(file);
 * ```
 */
export const exportIncentiveCodes = async (dealId: number): Promise<File> => {
  try {
    return await api.getFile(
      ApiTarget.V1,
      `deals/${dealId}/incentive_tiers/codes/export`
    );
  } catch (error) {
    console.error(
      `Failed to export incentive codes for deal ${dealId}:`,
      error
    );
    throw error;
  }
};
