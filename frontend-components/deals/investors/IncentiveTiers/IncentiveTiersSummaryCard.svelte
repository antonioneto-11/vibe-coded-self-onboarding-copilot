<script lang="ts">
  import {investorIncentivePlan} from 'Store/deals/investors/incentivePlanStore';
  import IncentivesSummaryCard from 'Components/deals/IncentiveTiers/Common/IncentivesSummaryCard.svelte';
  import {investor} from 'Store/deals/investors/investorStore';
  import {deal} from 'Store/deals/dealStore';
  import {volumeBonus} from 'Store/investorProfile/volumeBonusStore';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import {Card} from 'Catalyst/components/Card';
  import {onMount} from 'svelte';
  import {get} from 'svelte/store';
  import {deriveSharesInfo} from 'Utility/deals/incentiveTiers/derivedValues';
  import {
    loadDealFeatureFlags,
    dealFeatureFlagsStore,
  } from 'Store/deals/dealFeatureFlagsStore';
  import {
    getInvestorIncentiveTierStore,
    investorIncentiveTierStore,
  } from 'Store/incentiveTierStore';
  import VolumeBonusCard from 'Components/deals/IncentiveTiers/Common/VolumeBonusCard.svelte';
  export let dealId;
  export let investorId;

  let shares;
  let originalShares;

  onMount(() => {
    if (!(investorId && dealId)) return;

    Promise.all([
      investor.load(dealId, investorId),
      deal.load(dealId),
      investorIncentivePlan.load(investorId, dealId),
      loadDealFeatureFlags(dealId),
    ]).then(() => {
      const flags = get(dealFeatureFlagsStore);
      if (flags) {
        getInvestorIncentiveTierStore(dealId, flags, investorId);
      }

      const loadedDeal = get(deal);
      const loadedInvestor = get(investor);
      if (loadedDeal?.volume_deal && loadedInvestor) {
        volumeBonus.reload(loadedInvestor.id, loadedDeal.id);
      }
    });
  });

  $: {
    const info = deriveSharesInfo(
      $investorIncentiveTierStore,
      $investor,
      $investorIncentivePlan
    );
    shares = info.shares;
    originalShares = info.originalShares;
  }
</script>

<CatalystApp>
  <Card fullWidthContent={true} class="w-full px-4 py-3 gap-4 flex flex-col">
    <h3
      class="text-[1.25rem] leading-6 font-medium font-inter text-[--palettes-neutral-800]"
    >
      Incentives
    </h3>
    <div class="flex w-full gap-4">
      {#if $investor && $deal}
        <div class="flex-1 min-w-0">
          <IncentivesSummaryCard
            incentiveTiers={$investorIncentiveTierStore}
            investmentAmount={$investor?.investmentValue}
            currencySymbol={$deal?.currency_symbol}
            securityType={$deal?.security_type}
            {originalShares}
            {shares}
            bonusShares={$volumeBonus[$investor?.id]?.volume_bonus_shares || 0}
            maximumDiscountPercentage={$deal?.maximum_discount_percentage}
            collapsible={false}
          />
        </div>
        {#if $volumeBonus[$investor?.id]?.volume_bonus_shares > 0}
          <div class="flex-1 min-w-0">
            <VolumeBonusCard
              currentInvestmentAmount={$volumeBonus[$investor?.id]
                ?.current_investment?.amount || 0}
              additionalInvestmentAmount={$volumeBonus[$investor?.id]
                ?.additional_investment?.amount || 0}
              volumeTierName={$volumeBonus[$investor?.id]?.volume_tier_name}
              currencySymbol={$deal?.currency_symbol}
            />
          </div>
        {/if}
      {/if}
    </div>
  </Card>
</CatalystApp>
