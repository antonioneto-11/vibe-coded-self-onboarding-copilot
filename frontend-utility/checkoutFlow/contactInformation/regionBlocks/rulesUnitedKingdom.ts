import {get} from 'svelte/store';
import {validUK} from 'Utility/commons/countries/codes';
import {
  dealTypeStore,
  flagStore,
  dealSettingStore,
} from 'Utility/checkoutFlow/checkoutSubscriptions';
import type {CountryValidation} from 'Types/checkoutFlow/regionBlocks';
import {COUNTRY_BLOCK_REASON} from 'Types/checkoutFlow/regionBlocks';
import {
  SectionsId,
  mappedSections as mappedSectionsStore,
} from 'Store/ibex/checkouts/sectionsStore';

/**
 * Check if the given country code is blocked due to countries other than UK being unqualified for a Reg S deal.
 * @param countryCode The country code to check
 * @returns true if the country code is blocked, false otherwise
 */
const onlyUkAllowedOnRegS = (countryCode: string): boolean => {
  const {enable_uk_only_reg_s} = flagStore;

  return enable_uk_only_reg_s && !validUK(countryCode);
};

/**
 * Check if the given country code is UK and allowed to have non accredited investors.
 * @param countryCode The country code to check
 * @returns true if the country code is blocked, false otherwise
 */
const allowNonAccreditedOnUkAndRegCf = (countryCode: string): boolean => {
  const currentSection =
    get(mappedSectionsStore)[SectionsId.STAGE_INVESTOR_CONFIRMATION];

  // This is an exclusive rule that only applies to the investor confirmation section
  if (!currentSection?.opened) return false;

  const {enable_uk_non_accredited_investors} = dealSettingStore;
  const {isRegCf} = dealTypeStore;

  return isRegCf && validUK(countryCode) && !enable_uk_non_accredited_investors;
};

/**
 * Rules made for the United Kingdom.
 * @returns An array of CountryValidation objects. Each object represents a rule and contains:
 * - 'validate': a function that determines whether the rule applies.
 * - 'reasonCode': a COUNTRY_BLOCK_REASON value that indicates why a country might be blocked.
 * - 'userMessage': (optional) a string that provides a user-friendly explanation of the block.
 */
const rules: CountryValidation[] = [
  {
    validate: onlyUkAllowedOnRegS,
    reasonCode: COUNTRY_BLOCK_REASON.DEAL_SETTING,
  },
  {
    validate: allowNonAccreditedOnUkAndRegCf,
    reasonCode: COUNTRY_BLOCK_REASON.UK_NON_ACCREDITED_INVESTORS,
  },
];

export default rules;
