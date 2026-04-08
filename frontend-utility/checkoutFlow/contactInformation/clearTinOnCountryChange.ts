/**
 * Utility function to handle TIN clearing when country changes
 * This prevents validation errors when a user changes their address country
 * and the TIN format no longer matches the new country
 */

export interface ClearTinResult {
  tinValue: string;
  isEditingTin: boolean;
  newPreviousCode: string;
}

/**
 * Handles TIN clearing and editing state when country code changes
 *
 * @param currentCountryCode - The current country code from the store
 * @param previousCountryCode - The previous country code to compare against
 * @param currentTinValue - The current TIN value
 * @param currentIsEditingTin - The current editing state
 * @returns An object with updated TIN value, editing state, and new previous code to track
 *
 * @example
 * ```typescript
 * let previousCountryCode = $entityStore?.countryCode;
 * let isEditingTin = !$entityStore?.tin;
 *
 * $: {
 *   const result = clearTinOnCountryChange(
 *     $entityStore?.countryCode,
 *     previousCountryCode,
 *     $entityStore?.tin,
 *     isEditingTin
 *   );
 *   $entityStore.tin = result.tinValue;
 *   isEditingTin = result.isEditingTin;
 *   previousCountryCode = result.newPreviousCode;
 * }
 * ```
 */
export function clearTinOnCountryChange(
  currentCountryCode: string | undefined,
  previousCountryCode: string | undefined,
  currentTinValue: string,
  currentIsEditingTin: boolean
): ClearTinResult {
  // Check if country code exists and has changed
  if (
    currentCountryCode &&
    currentCountryCode !== previousCountryCode &&
    previousCountryCode
  ) {
    // Country has changed - clear TIN and force edit mode
    return {
      tinValue: '',
      isEditingTin: true,
      newPreviousCode: currentCountryCode,
    };
  }

  // No change or first load - keep current values
  return {
    tinValue: currentTinValue,
    isEditingTin: currentIsEditingTin,
    newPreviousCode: currentCountryCode || previousCountryCode || '',
  };
}
