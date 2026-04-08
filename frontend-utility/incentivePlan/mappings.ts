import {IncentiveTierStatus} from 'Types/incentivePlan/incentiveTypes';
import type {IncentivePlanData} from 'Types/incentivePlan/incentiveTypes';
import {isoDateToString} from 'Utility/deals/settings/IncentivesSettings';
import {percentageMask, unmaskPercentage} from 'Utility/formatters/mask';

export const mapIncentivePlansResponse = (
  incentive_plans: IncentivePlanData[]
): IncentivePlanData[] => {
  return incentive_plans.map(incentive_plan => {
    return mapIncentivePlanResponse(incentive_plan);
  });
};

export const mapIncentivePlanResponse = (
  incentive_plan: IncentivePlanData
): IncentivePlanData => {
  return {
    ...incentive_plan,
    tiers: incentive_plan.tiers.map(tier => {
      const {funded_by} = tier;
      const incentive_percentage = percentageMask(
        // prevent rounding errors
        (Number(tier.incentive_percentage) * 100).toFixed(4),
        {padFractionalZeros: true}
      );

      return {
        ...tier,
        funded_by: isoDateToString(funded_by),
        incentive_percentage,
        _delete: false,
      };
    }),
  };
};

export const mapIncentivePlanPayload = (
  incentive_plan: IncentivePlanData
): IncentivePlanData => {
  const {tiers} = incentive_plan;

  let anyActiveTier = false;

  const mappedTiers = tiers.map(tier => {
    let incentivePercentage = String(
      // prevent rounding errors
      (Number(unmaskPercentage(tier.incentive_percentage)) / 100).toFixed(4)
    );

    if (tier.id) {
      if (tier.status === IncentiveTierStatus.ACTIVE) {
        incentivePercentage = undefined;
        anyActiveTier = true;
      }

      if (tier.status === IncentiveTierStatus.COMPLETE) {
        return undefined;
      }
    }

    return {
      id: tier.id,
      end_at: tier.end_at,
      incentive_percentage: incentivePercentage,
      _delete: tier._delete,
    };
  });

  if (anyActiveTier) {
    delete incentive_plan.active_at;
    delete incentive_plan.funded_by_offset;
  }

  return {
    ...incentive_plan,
    plan_type: undefined,
    tiers: mappedTiers.filter(tier => tier !== undefined),
  };
};
