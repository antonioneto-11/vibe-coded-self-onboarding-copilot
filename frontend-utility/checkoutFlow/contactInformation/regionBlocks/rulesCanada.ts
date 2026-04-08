import {validCA} from 'Utility/commons/countries/codes';
import {
  dealStore,
  dealTypeStore,
  flagStore,
  investorStore,
} from 'Utility/checkoutFlow/checkoutSubscriptions';
import type {CountryValidation} from 'Types/checkoutFlow/regionBlocks';
import {COUNTRY_BLOCK_REASON} from 'Types/checkoutFlow/regionBlocks';
import {DealRaiseTypeCodes} from 'Store/ibex/checkouts/investorCheckoutStore';

// This is an additional check to see if the investor is Canadian and the deal is a valid US deal type
export const canadianWithUsDealType = (
  countryCode: string,
  dealType: DealRaiseTypeCodes = null
): boolean => {
  return (
    validCA(countryCode) &&
    (dealType === DealRaiseTypeCodes.REG_A ||
      dealType === DealRaiseTypeCodes.REG_D_506_C ||
      dealType === DealRaiseTypeCodes.REG_CF)
  );
};

/**
 * Check if the given country code is blocked due to high investment amount for Offering Memorandum deal.
 * Also checks if the country code is Canada.
 * @param countryCode The country code to check
 * @returns true if the country code is blocked, false otherwise
 */
const onlyBlockCanadianOnOm = (countryCode: string): boolean => {
  if (!validCA(countryCode) || !investorStore || !dealStore || !dealTypeStore)
    return false;

  const {investment_amount} = investorStore;
  const {currency} = dealStore;
  const {isOm} = dealTypeStore;
  const isInvestmentInvalid =
    (investment_amount > 7200 && currency === 'USD') ||
    (investment_amount > 10000 && currency === 'CAD');

  return isOm && isInvestmentInvalid;
};

/**
 * Check if the given country code is blocked due to CA unqualified being enabled.
 * @param countryCode The country code to check
 * @returns true if the country code is blocked, false otherwise
 */
const onlyCaBlocked = (countryCode: string): boolean => {
  const {enable_ca_unqualified} = flagStore;
  return enable_ca_unqualified && validCA(countryCode);
};

/**
 * Check if the given country code is blocked due to countries other than CA being unqualified for Offering Memorandum deal.
 * @param countryCode The country code to check
 * @returns true if the country code is blocked, false otherwise
 */
const onlyCaAllowedOnRegOm = (countryCode: string): boolean => {
  const {isOm} = dealTypeStore;

  return isOm && !validCA(countryCode);
};

/**
 * Rules made for Canada.
 * @returns An array of CountryValidation objects. Each object represents a rule and contains:
 * - 'validate': a function that determines whether the rule applies.
 * - 'reasonCode': a COUNTRY_BLOCK_REASON value that indicates why a country might be blocked.
 * - 'userMessage': (optional) a string that provides a user-friendly explanation of the block.
 */
const rules: CountryValidation[] = [
  {
    validate: onlyCaBlocked,
    reasonCode: COUNTRY_BLOCK_REASON.DEAL_SETTING,
    userMessage:
      'Canadians do not qualify to invest in this offering. Please provide a non-Canadian address to continue.',
  },
  {
    validate: onlyCaAllowedOnRegOm,
    reasonCode: COUNTRY_BLOCK_REASON.REGULATION,
  },
  {
    validate: onlyBlockCanadianOnOm,
    reasonCode: COUNTRY_BLOCK_REASON.UNSUPPORTED,
  },
];

export default rules;
