<script lang="ts">
  import InvestmentAmountCell from 'Catalyst/components/Table/CellComponents/InvestmentAmountCell/InvestmentAmountCell.svelte';
  import NumericCell from 'Catalyst/components/Table/CellComponents/NumericCell/NumericCell.svelte';

  export let label: string;
  export let value: number;
  export let type: 'currency' | 'numeric' | 'percentage' = 'numeric';

  const currencyOptions = {minimumFractionDigits: 2, maximumFractionDigits: 2};
</script>

<div
  class="flex justify-between items-center py-1 border-b border-gray-100 last:border-b-0"
>
  <span class="text-xs text-gray-400 tracking-wide font-medium">
    {label}
  </span>
  <span class="text-sm">
    {#if type === 'currency'}
      <InvestmentAmountCell
        investmentAmount={value}
        isBold={false}
        options={currencyOptions}
      />
    {:else if type === 'percentage'}
      <NumericCell {value} type="percentage" />
    {:else}
      <NumericCell {value} type="numeric" />
    {/if}
  </span>
</div>
