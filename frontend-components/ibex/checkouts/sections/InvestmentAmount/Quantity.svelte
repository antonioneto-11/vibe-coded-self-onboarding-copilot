<script lang="ts">
  import {onMount} from 'svelte';
  import {investorIncentivePlan} from 'Store/deals/investors/incentivePlanStore';
  import {integerMask} from 'Utility/formatters/mask';
  import type {Deal, Investor} from 'Utility/investorFlow/entity';

  export let investor: Investor;
  export let deal: Deal;

  $: isLoyaltyOrTimeDeal = deal.time_deal || deal.loyalty_deal;

  $: original_number_of_securities = isLoyaltyOrTimeDeal
    ? $investorIncentivePlan[investor.id]?.full_number_of_securities || 0
    : 0;

  onMount(() => {
    if (isLoyaltyOrTimeDeal) {
      investorIncentivePlan.load(investor.id, deal.id);
    }
  });
</script>

{#if isLoyaltyOrTimeDeal && original_number_of_securities < investor?.number_of_securities}
  <s class="original-quantity" data-testid="original-quantity"
    >{integerMask(original_number_of_securities)}</s
  >
  <span data-testid="current-quantity"
    >{integerMask(investor?.number_of_securities)}</span
  >
{:else}
  <span data-testid="current-quantity"
    >{integerMask(investor?.number_of_securities)}</span
  >
{/if}

<style lang="postcss">
  .original-quantity {
    color: var(--dm-text-secondary-color, var(--palettes-neutral-575, #667085));
  }
</style>
