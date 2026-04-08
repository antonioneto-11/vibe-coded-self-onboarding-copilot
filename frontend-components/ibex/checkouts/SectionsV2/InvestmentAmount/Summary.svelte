<script lang="ts">
  import {dollarMask} from 'Utility/formatters/mask';
  import Quantity from 'Components/ibex/checkouts/sections/InvestmentAmount/Quantity.svelte';
  import {investor, deal} from 'Store/ibex/checkouts/investorCheckoutStore';

  export let hideUnitConverter: boolean = false;
</script>

<div
  class="flex items-center gap-1 mt-1"
  data-testid="investment-amount-summary"
>
  {#if !$deal.free_shares_deal}
    <span class="text-[--palettes-neutral-400] text-base font-normal">
      {$deal?.currency}
    </span>
    <span class="text-[--palettes-neutral-800] text-lg font-medium">
      {dollarMask($investor?.investment_amount, $deal?.currency_symbol)}
    </span>
  {/if}
  {#if !$deal.free_shares_deal && !hideUnitConverter}
    <span class="text-[--palettes-neutral-500] text-sm font-normal">for</span>
  {/if}
  {#if !hideUnitConverter}
    <span class="text-[--palettes-neutral-500] text-sm font-normal">
      <Quantity investor={$investor} deal={$deal} /> Shares
    </span>
  {/if}
</div>
