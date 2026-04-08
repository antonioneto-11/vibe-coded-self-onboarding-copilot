import type {FilterOptions, TableFilter} from 'Utility/agGridTable/tabFilters';
import {getPlatforms} from 'Utility/campaignPerformanceTracker';

/**
 * Updates platform filter options based on current date range and issuer
 * @param dealId - Deal ID
 * @param startDate - Start date in ISO format
 * @param endDate - End date in ISO format
 * @param issuerId - Optional issuer ID
 * @param currentFilterOptions - Current filter options to merge with
 * @param abortController - Optional AbortController for canceling the request
 * @returns Updated filter options with platform options, or null if request was aborted
 */
export const updatePlatformFilterOptions = async (
  dealId: string,
  startDate: string,
  endDate: string,
  issuerId: string | null | undefined,
  currentFilterOptions: FilterOptions,
  abortController?: AbortController
): Promise<FilterOptions | null> => {
  try {
    const platforms = await getPlatforms(
      dealId,
      startDate,
      endDate,
      issuerId || undefined,
      abortController?.signal
    );

    return {
      ...currentFilterOptions,
      platform: platforms.map(p => ({key: p, label: p})),
    };
  } catch (error) {
    if (error instanceof Error && error.name === 'AbortError') {
      // Return null if request was aborted - caller should check signal.aborted
      return null;
    }
    console.error(error);
    // Return options with empty platform array on error
    return {
      ...currentFilterOptions,
      platform: [],
    };
  }
};

/**
 * Validates and removes invalid platform filter values
 * @param filters - Array of table filters
 * @param validPlatforms - Array of valid platform values (keys)
 * @returns Array of filters with invalid platform conditions removed
 */
export const validatePlatformFilterValues = (
  filters: TableFilter[],
  validPlatforms: string[]
): TableFilter[] => {
  return filters.map(filter => {
    // Only process platform filters
    if (filter.filter.value !== 'platform') {
      return filter;
    }

    // Filter out conditions with invalid platform values
    const validConditions = filter.conditions.filter(condition => {
      return validPlatforms.includes(condition.value);
    });

    // If no valid conditions remain, return filter with empty conditions
    // (The filter will be effectively inactive but still present)
    return {
      ...filter,
      conditions: validConditions,
    };
  });
};
