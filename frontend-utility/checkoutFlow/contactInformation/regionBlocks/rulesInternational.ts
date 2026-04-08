import {
  blockedInternational,
  validInternational,
} from 'Utility/commons/countries/codes';
import {dealSettingStore} from 'Utility/checkoutFlow/checkoutSubscriptions';
import type {CountryValidation} from 'Types/checkoutFlow/regionBlocks';
import {COUNTRY_BLOCK_REASON} from 'Types/checkoutFlow/regionBlocks';

/**
 * Check if the given country code is blocked due to international investors being unqualified.
 * @param countryCode The country code to check
 * @returns true if the country code is blocked, false otherwise
 */
const onlyInternationalBlocked = (countryCode: string): boolean => {
  const {international_investors_unqualified} = dealSettingStore;
  return validInternational(countryCode) && international_investors_unqualified;
};

/**
 * Rules made for international countries.
 * @returns An array of CountryValidation objects. Each object represents a rule and contains:
 * - 'validate': a function that determines whether the rule applies.
 * - 'reasonCode': a COUNTRY_BLOCK_REASON value that indicates why a country might be blocked.
 * - 'userMessage': (optional) a string that provides a user-friendly explanation of the block.
 */
const rules: CountryValidation[] = [
  {
    validate: onlyInternationalBlocked,
    reasonCode: COUNTRY_BLOCK_REASON.DEAL_SETTING,
  },
  {
    validate: blockedInternational,
    reasonCode: COUNTRY_BLOCK_REASON.PROHIBITED,
  },
];

export default rules;
