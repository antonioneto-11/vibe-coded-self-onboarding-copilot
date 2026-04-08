import type {DealFeatureFlags} from 'Types/deals/dealFeatureFlags';
import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
import {TierType} from 'Types/incentiveTier/incentiveTierTypes';

/**
 * Returns true if a free shares incentive tier is enabled for the given deal
 * flags
 *
 * @param {DealFeatureFlags} dealFlags the deal flags to derive the return
 */
export const freeSharesEnabled = (dealFlags: DealFeatureFlags): boolean => {
  return !!(
    dealFlags.enhanced_perks_free_shares_enabled ||
    dealFlags.enhanced_perks_free_shares_codes_enabled
  );
};

export const timeEnabled = (dealFlags: DealFeatureFlags): boolean => {
  return !!dealFlags.enhanced_perks_time_enabled;
};

export const loyaltyEnabled = (dealFlags: DealFeatureFlags): boolean => {
  return !!dealFlags.enhanced_perks_loyalty_enabled;
};

export const volumeEnabled = (dealFlags: DealFeatureFlags): boolean => {
  return !!dealFlags.enhanced_perks_volume_enabled;
};

/**
 * Returns true if any kind of incentive tiers are enabled for the given deal
 * flags
 *
 * @param {DealFeatureFlags} dealFlags the deal flags to derive the return
 */
export const incentiveTiersEnabled = (dealFlags: DealFeatureFlags): boolean => {
  return (
    freeSharesEnabled(dealFlags) ||
    timeEnabled(dealFlags) ||
    loyaltyEnabled(dealFlags) ||
    volumeEnabled(dealFlags)
  );
};

/**
 * Returns true if the given incentive tiers contain any free shares codes tiers
 *
 * @param {IncentiveTier[]} tiers the incentive tiers to check
 */
export const hasFreeSharesCodes = (tiers: IncentiveTier[]): boolean => {
  return tiers.some(tier => tier.tierType === TierType.FREE_SHARES_CODES);
};

/**
 * Returns true if free shares codes should be shown based on feature flags,
 * promotion status, and available tiers
 *
 * @param {DealFeatureFlags} dealFlags the deal flags to check
 * @param {boolean} hasSubmittedPromotion whether the promotion has been submitted
 * @param {IncentiveTier[]} tiers the incentive tiers to check
 */
export const shouldShowFreeShareCodes = (
  dealFlags: DealFeatureFlags,
  hasSubmittedPromotion: boolean,
  tiers: IncentiveTier[]
): boolean => {
  return (
    !!dealFlags.enhanced_perks_free_shares_codes_enabled &&
    !hasSubmittedPromotion &&
    hasFreeSharesCodes(tiers)
  );
};
