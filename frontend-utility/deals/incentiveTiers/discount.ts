import type {
  IncentiveTier,
  TierType,
} from 'Types/incentiveTier/incentiveTierTypes';

export const calculateTotalDiscountPercentage = (
  tiers: IncentiveTier[],
  excludeTierTypes: TierType[] = []
): number => {
  const PRECISION_MULTIPLIER = 10000;

  const total = tiers
    .filter(tier => !excludeTierTypes.includes(tier.tierType))
    .reduce((acc, tier) => {
      const basisPoints = Math.round(
        (tier.discountPercentage || 0) * PRECISION_MULTIPLIER
      );
      return acc + basisPoints;
    }, 0);

  return total / PRECISION_MULTIPLIER;
};

export const hasMaximumDiscountApplied = (
  totalDiscountPercentage: number,
  maximumDiscountPercentage = 0
): boolean =>
  maximumDiscountPercentage > 0 &&
  totalDiscountPercentage > maximumDiscountPercentage;

export const getDiscountPercentage = (
  fullPriceCents: number,
  finalPriceCents: number
): number => {
  if (fullPriceCents === 0) return 0;
  const discount = fullPriceCents - finalPriceCents;
  return Number(((discount / fullPriceCents) * 100).toFixed(2));
};
