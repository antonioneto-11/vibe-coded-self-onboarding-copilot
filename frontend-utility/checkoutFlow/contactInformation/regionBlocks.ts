import type {CountryBlockReason} from 'Types/checkoutFlow/regionBlocks';
import {
  COUNTRY_BLOCK_REASON,
  COUNTRY_BLOCK_REASON_MESSAGE,
} from 'Types/checkoutFlow/regionBlocks';
import {validCountry} from 'Utility/commons/countries/codes';
import rulesCanada from 'Utility/checkoutFlow/contactInformation/regionBlocks/rulesCanada';
import rulesUnitedStates from 'Utility/checkoutFlow/contactInformation/regionBlocks/rulesUnitedStates';
import rulesUnitedKingdom from 'Utility/checkoutFlow/contactInformation/regionBlocks/rulesUnitedKingdom';
import rulesInternational from 'Utility/checkoutFlow/contactInformation/regionBlocks/rulesInternational';

const existingRules = [
  ...rulesCanada,
  ...rulesUnitedStates,
  ...rulesUnitedKingdom,
  ...rulesInternational,
];

/**
 * Checks if a country is blocked based on a given reason.
 *
 * @param {string} countryCode - The country code to check for blocking.
 * @param {COUNTRY_BLOCK_REASON} [reason] - An optional reason code to check for a specific block. If not provided, the function will check for any block.
 *
 * @returns {CountryBlockReason} An object indicating whether the country is blocked, along with the reason for the block if it is blocked.
 */
export const isCountryBlocked = (
  countryCode: string,
  reason?: COUNTRY_BLOCK_REASON
): CountryBlockReason => {
  const unblockedResponse = {blocked: false};
  if (countryCode === '') return unblockedResponse;

  const blockCountry = (
    reason: COUNTRY_BLOCK_REASON,
    userMessage: string = COUNTRY_BLOCK_REASON_MESSAGE[reason]
  ): CountryBlockReason => {
    // we don't want to show any message for this rule
    if (reason === COUNTRY_BLOCK_REASON.UNSUPPORTED) userMessage = '';

    return {
      blocked: true,
      reason: {
        code: reason,
        userMessage,
      },
    };
  };

  for (const rule of existingRules) {
    // If reason is provided, and the current rule does not match it, skip this rule
    if (reason && rule.reasonCode !== reason) continue;

    // If the validation is true, block the country
    if (rule.validate(countryCode)) {
      return blockCountry(rule.reasonCode, rule.userMessage);
    }
  }

  // if a reason is provided and it was not blocked, we don't want to run any other validation
  if (reason) return unblockedResponse;

  // we want to run this validation in the end, otherwise it will block prohibited countries before checking other rules
  if (!validCountry(countryCode)) {
    return blockCountry(COUNTRY_BLOCK_REASON.REGULATION);
  }

  return unblockedResponse;
};

export const countryBlockReason = (code: COUNTRY_BLOCK_REASON) => {
  return {
    isCountryUnsupported: code === COUNTRY_BLOCK_REASON.UNSUPPORTED,
  };
};
