<script lang="ts">
  import type {HoldingTotals} from 'Types/TaAutomations/Engage/types';
  import {dollarsToString} from 'Utility/formatters/currency';
  import {integerMask} from 'Utility/formatters/mask';

  export let holdingTotals: HoldingTotals;

  $: totalValue = dollarsToString(holdingTotals.total_value);
  $: totalQuantity = integerMask(holdingTotals.quantity);
</script>

<div class="flex px-4 py-3 items-center">
  <div class="flex flex-col">
    <h3 class="text-sm font-medium text-[#2E9990]">Quantity</h3>
    <span class="text-2xl text-[#344054] font-normal"
      >{totalQuantity} shares</span
    >
  </div>
  <div class="px-6">
    <div class="w-px h-10 bg-[#EAECF0]" />
  </div>
  <div class="flex flex-col">
    <h3 class="text-sm font-medium text-[#2E9990]">Total Value</h3>
    <span class="text-2xl text-[#344054] font-normal">${totalValue}</span>
  </div>
</div>
