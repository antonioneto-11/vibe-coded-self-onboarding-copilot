import {validUS} from 'Utility/commons/countries/codes';
import {
  dealTypeStore,
  flagStore,
} from 'Utility/checkoutFlow/checkoutSubscriptions';
import type {CountryValidation} from 'Types/checkoutFlow/regionBlocks';
import {COUNTRY_BLOCK_REASON} from 'Types/checkoutFlow/regionBlocks';

/**
 * Check if the given country code is blocked due to US being unqualified for a Reg S deal.
 * @param countryCode The country code to check
 * @returns true if the country code is blocked, false otherwise
 */
const onlyUsBlockedOnRegS = (countryCode: string): boolean => {
  return dealTypeStore.isRegS && validUS(countryCode);
};

/**
 * Check if the country code is allowed under US only Reg A, when US only Reg A is disabled
 * the country code is always allowed.
 * @param countryCode The country code to check
 * @returns true if the country code is blocked, false otherwise
 */
const onlyUsAllowedOnRegA = (countryCode: string): boolean => {
  const {enable_us_only_reg_a} = flagStore;
  return enable_us_only_reg_a && !validUS(countryCode);
};

/**
 * Rules made for the United States.
 * @returns An array of CountryValidation objects. Each object represents a rule and contains:
 * - 'validate': a function that determines whether the rule applies.
 * - 'reasonCode': a COUNTRY_BLOCK_REASON value that indicates why a country might be blocked.
 * - 'userMessage': (optional) a string that provides a user-friendly explanation of the block.
 */
const rules: CountryValidation[] = [
  {
    validate: onlyUsBlockedOnRegS,
    reasonCode: COUNTRY_BLOCK_REASON.REGULATION,
  },
  {
    validate: onlyUsAllowedOnRegA,
    reasonCode: COUNTRY_BLOCK_REASON.DEAL_SETTING,
    userMessage:
      'Only US investors are qualified to invest in this offering. Please provide a US address to continue.',
  },
];

export default rules;
