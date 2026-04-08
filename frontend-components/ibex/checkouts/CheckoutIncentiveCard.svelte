<script lang="ts">
  import {checkoutPendingStepsCount} from 'Store/ibex/checkouts/sectionsStore';
  import {investorIncentiveTierStore} from 'Store/incentiveTierStore';
  import {investor, deal} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {investorIncentivePlan} from 'Store/deals/investors/incentivePlanStore';
  import {deriveSharesInfo} from 'Utility/deals/incentiveTiers/derivedValues';
  import {volumeBonus} from 'Store/investorProfile/volumeBonusStore';
  import IncentivesSummaryCard from 'Components/deals/IncentiveTiers/Common/IncentivesSummaryCard.svelte';
  import {Icon} from 'Catalyst/components/Icon';
  import {dealExperiments} from 'Store/InvestorFlowStore';

  const getStepsText = (steps: number) => {
    switch (steps) {
      case 1:
        return 'Last step to complete your investment!';
      case 2:
        return 'Two more steps to complete your investment!';
      default:
        return 'Only a few more steps to complete your investment!';
    }
  };

  let shares: number;
  let originalShares: number;

  $: if (
    $deal?.volume_deal &&
    $investor &&
    $deal?.id &&
    ($investor?.id || $investor?.investor_profile_id) // this forces reactivity when the investor profile changes
  ) {
    volumeBonus.reload($investor?.id, $deal?.id);
  }

  $: if ($deal?.time_deal && $investor?.id && $deal?.id) {
    investorIncentivePlan.load($investor?.id, $deal?.id);
  }

  $: {
    const info = deriveSharesInfo(
      $investorIncentiveTierStore,
      $investor,
      $investorIncentivePlan
    );
    shares = info.shares;
    originalShares = info.originalShares;
  }

  $: investmentAmount = $investor?.investment_amount || 0;
  $: bonusShares = $volumeBonus[$investor?.id]?.volume_bonus_shares || 0;
</script>

{#if $investorIncentiveTierStore.length > 0}
  <IncentivesSummaryCard
    incentiveTiers={$investorIncentiveTierStore}
    {investmentAmount}
    currencySymbol={$deal?.currency_symbol}
    securityType={$deal.security_type}
    {originalShares}
    {shares}
    {bonusShares}
    maximumDiscountPercentage={$deal.maximum_discount_percentage}
    isCheckout={true}
  />
{/if}

<div
  class="flex p-[1rem] items-start gap-[0.5rem] self-stretch rounded-[1rem] bg-[--dm-bg-secondary-color,#E2F4F1]"
  class:mt-[1.5rem]={!$dealExperiments.displaySteppedNavigation}
  class:max-w-[45rem]={!$dealExperiments.displaySteppedNavigation}
  class:my-4={$dealExperiments.displaySteppedNavigation}
>
  <div
    class="flex justify-center items-center gap-[0.625rem] w-[1rem] h-[1rem] text-[--dm-text-primary-color,#00857C]"
  >
    <Icon name="info" />
  </div>
  <p
    data-testid="steps-pending-text"
    class="text-[--dm-text-primary-color,#00857C] font-[--dm-font-family,'Inter'] text-[0.875rem] font-normal leading-[1.25rem] max-w-[37.5rem] flex-[1_0_0] self-stretch"
  >
    {getStepsText($checkoutPendingStepsCount)}
  </p>
</div>
