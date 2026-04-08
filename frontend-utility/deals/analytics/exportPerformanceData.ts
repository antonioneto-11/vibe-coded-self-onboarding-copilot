import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {PerformanceDataFilters} from './types';

/**
 * Exports performance data for a deal as a CSV file
 *
 * @param dealId - The ID of the deal
 * @param aggregation - The time aggregation to use for the export
 * @returns A File object containing the CSV data
 *
 * @example
 * ```typescript
 * const file = await exportPerformanceData('123', 'weekly');
 * downloadFile(file);
 * ```
 */
export const exportPerformanceData = async (
  dealId: string,
  aggregation: PerformanceDataFilters['aggregation']
): Promise<File> => {
  try {
    return await api.getFile(
      ApiTarget.V1,
      `deals/${dealId}/forecast/performance_data/export?aggregation=${aggregation}`
    );
  } catch (error) {
    console.error(
      `Failed to export performance data for deal ${dealId}:`,
      error
    );
    throw error;
  }
};
