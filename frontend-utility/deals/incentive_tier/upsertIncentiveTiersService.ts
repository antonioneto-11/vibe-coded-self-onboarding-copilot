import {get} from 'svelte/store';
import {groupedIncentiveTiers} from 'Store/incentiveTierStore';
import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
import {postIncentiveTier} from 'Utility/deals/incentive_tier/postIncentiveTiers';
import {putIncentiveTier} from 'Utility/deals/incentive_tier/putIncentiveTiers';
import {camelizeKeys} from 'Utility/commons/transformKeys';
import {dirtyTiersForms, addSuccessUpdateTier} from 'Store/incentiveTierStore';

export const filterIncentiveTiersForUpdate = (): IncentiveTier[] => {
  const storeValue = get(groupedIncentiveTiers) as [string, IncentiveTier[]][];

  const values = storeValue.flatMap(([_, tiers]) => tiers);
  const dirtyForms = get(dirtyTiersForms);

  return values.filter(tier => !tier.id || dirtyForms.has(tier.id));
};

interface UpsertResult {
  success: boolean;
  results?: Array<IncentiveTier | {error: string}>;
  errors?: string[];
}

const processTier = async (
  dealId: number,
  tier: IncentiveTier
): Promise<UpsertResult> => {
  try {
    let result;
    if (tier.id) {
      result = await putIncentiveTier(dealId, tier);
      if (result && result.id) {
        addSuccessUpdateTier(result.id);
      }
    } else {
      result = await postIncentiveTier(dealId, tier);
    }
    return {success: true, results: [result]};
  } catch (error) {
    return {
      success: false,
      results: [{error: error.message}],
      errors: error instanceof Error ? [error.message] : [String(error)],
    };
  }
};

const aggregateResults = (results: UpsertResult[]): UpsertResult => {
  const allSuccess = results.every(result => result.success);
  if (allSuccess) {
    return {
      success: true,
      results: results.flatMap(result =>
        camelizeKeys(result.results)
      ) as IncentiveTier[],
    };
  } else {
    return {
      success: false,
      results: results.flatMap(result => result.results),
      errors: results
        .filter(result => !result.success)
        .flatMap(result => result.errors),
    };
  }
};

export const upsertIncentiveTiers = async (
  dealId: number
): Promise<UpsertResult> => {
  const tiers = filterIncentiveTiersForUpdate();

  const processPromises = tiers.map(tier => processTier(dealId, tier));
  const results = await Promise.all(processPromises);
  return aggregateResults(results);
};
