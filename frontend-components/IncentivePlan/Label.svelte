<script lang="ts">
  import {onMount} from 'svelte';
  import type {
    IncentivePlanInvestor,
    IncentiveLabelData,
  } from 'Types/incentivePlan/incentiveTypes';
  import {dollarMask} from 'Utility/formatters/mask';
  import {investorIncentivePlan} from 'Store/deals/investors/incentivePlanStore';
  import {getDiscountPercentage} from 'Utility/deals/incentiveTiers/discount';

  export let investorId: number;
  export let dealId: number;

  let incentiveData: IncentiveLabelData = {
    savedAmount: 0,
    discount: 0,
  };

  let priceDetails: IncentivePlanInvestor;

  $: priceDetails = $investorIncentivePlan[investorId];
  $: incentivePercentage = priceDetails?.effective_tier?.incentive_percentage
    ? Number(
        (priceDetails.effective_tier.incentive_percentage * 100).toFixed(2)
      )
    : getDiscountPercentage(
        priceDetails?.full_price?.amount_cents,
        priceDetails?.final_price?.amount_cents
      );

  $: incentiveData = {
    savedAmount: priceDetails?.saved_investment_amount,
    discount: incentivePercentage,
  };

  onMount(async () => {
    investorIncentivePlan.load(investorId, dealId);
  });
</script>

{#if incentiveData?.savedAmount > 0}
  <div
    class="incentive-label p-1 mt-2 rounded flex justify-content-between align-items-center"
    data-testid="incentive-label"
  >
    <span class="incentive-label-content pl-2">
      {dollarMask(incentiveData.savedAmount)} saved!
    </span>
    <span class="bg-white discount-label p-1 px-2 rounded">
      Discount {incentiveData.discount}%
    </span>
  </div>
{/if}

<style lang="postcss">
  .incentive-label {
    background-color: #eaf5f4;
    display: flex;
  }
  .incentive-label-content {
    color: #257a73;
    font-weight: 500;
    font-size: 0.75rem;
    line-height: 1.125rem;
  }
  .discount-label {
    color: #257a73;
    font-weight: 500;
    font-size: 0.75rem;
    line-height: 1.125rem;
  }
</style>
