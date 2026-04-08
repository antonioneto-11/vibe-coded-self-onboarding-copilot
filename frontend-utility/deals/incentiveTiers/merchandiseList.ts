import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
import {TierType} from 'Types/incentiveTier/incentiveTierTypes';
import {formatPercentage} from 'Utility/formatters/percentage';
import {isFreeSharesTier} from 'Store/deals/incentiveTiers/tierTypesUtils';
import {
  calculateTotalDiscountPercentage,
  hasMaximumDiscountApplied,
} from 'Utility/deals/incentiveTiers/discount';

const formatFreeShares = (tier: IncentiveTier): string[] => {
  if (tier.freeShares && tier.freeShares > 0) {
    return [`${tier.freeShares} free shares`];
  }
  return [];
};

const formatDiscount = (
  tiers: IncentiveTier[],
  maximumDiscountPercentage: number
): string[] => {
  const totalDiscountPercentage = calculateTotalDiscountPercentage(tiers);

  if (
    hasMaximumDiscountApplied(
      totalDiscountPercentage,
      maximumDiscountPercentage
    )
  ) {
    const maxBonusPercentage =
      maximumDiscountPercentage >= 1
        ? 0
        : maximumDiscountPercentage / (1 - maximumDiscountPercentage);
    return [
      `Get ${formatPercentage(
        maxBonusPercentage,
        1
      )}% bonus shares (max available bonus)`,
    ];
  }

  const bonusList = tiers
    .filter(tier => tier.bonusPercentage)
    .map(tier => `${formatPercentage(tier.bonusPercentage, 1)}%`)
    .join(' + ');

  if (bonusList) {
    return [`${bonusList} bonus shares`];
  }
  return [];
};

const tierFormatters = {
  [TierType.TIME]: formatDiscount,
  [TierType.LOYALTY]: formatDiscount,
  [TierType.VOLUME]: formatDiscount,
  [TierType.FREE_SHARES]: formatFreeShares,
  [TierType.FREE_SHARES_CODES]: formatFreeShares,
} as const;

const getLeadingItems = (incentiveTier: IncentiveTier): string[] => {
  const formatter = tierFormatters[incentiveTier.tierType];
  if (formatter) {
    return formatter(incentiveTier);
  }
  return [];
};

export const formatMerchandiseList = (
  incentiveTiers: IncentiveTier | IncentiveTier[],
  maximumDiscountPercentage = 0
): string[] => {
  const tierList = Array.isArray(incentiveTiers)
    ? incentiveTiers
    : incentiveTiers
      ? [incentiveTiers]
      : [];

  const groupedNonFreeSharesTiers = tierList.filter(
    tier =>
      tier.tierType === TierType.TIME ||
      tier.tierType === TierType.LOYALTY ||
      tier.tierType === TierType.VOLUME
  );

  const freeSharesTiers = tierList.filter(tier =>
    isFreeSharesTier(tier?.tierType)
  );

  const freeSharesLeadingItems =
    freeSharesTiers.length > 0
      ? freeSharesTiers.map(tier => getLeadingItems(tier)).flat()
      : [];

  const nonFreeSharesTierLeadingItems =
    groupedNonFreeSharesTiers.length > 0
      ? formatDiscount(groupedNonFreeSharesTiers, maximumDiscountPercentage)
      : [];

  const merchandiseList = [
    ...new Set(tierList.flatMap(tier => tier.merchandiseList || [])),
  ];

  return [
    ...freeSharesLeadingItems,
    ...nonFreeSharesTierLeadingItems,
    ...merchandiseList,
  ];
};
