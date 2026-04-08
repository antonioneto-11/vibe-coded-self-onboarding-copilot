import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
import {TierType} from 'Types/incentiveTier/incentiveTierTypes';
import {
  hasMaximumDiscountApplied,
  calculateTotalDiscountPercentage,
} from 'Utility/deals/incentiveTiers/discount';
import {getTierByType} from 'Store/deals/incentiveTiers/tierTypesUtils';

export type SharesInfo = {
  shares: number | undefined;
  originalShares: number | undefined;
};

export const getMaximumDiscountApplied = (
  tiers: IncentiveTier[],
  maximumDiscountPercentage: number
): boolean => {
  const total = calculateTotalDiscountPercentage(tiers);
  return hasMaximumDiscountApplied(total, maximumDiscountPercentage);
};

export const deriveSharesInfo = (
  tiers: IncentiveTier[],
  investor,
  investorIncentivePlan
): SharesInfo => {
  const hasDiscountTier = tiers.some(tier => tier?.discountPercentage);
  if (hasDiscountTier) {
    const shares =
      investor?.numberOfSecurities ?? investor?.number_of_securities;
    const originalShares =
      investorIncentivePlan?.[investor?.id]?.full_number_of_securities;
    return {shares, originalShares};
  }

  const freeShares =
    getTierByType(tiers, TierType.FREE_SHARES)?.freeShares ||
    getTierByType(tiers, TierType.FREE_SHARES_CODES)?.freeShares;

  return {shares: freeShares, originalShares: undefined};
};
