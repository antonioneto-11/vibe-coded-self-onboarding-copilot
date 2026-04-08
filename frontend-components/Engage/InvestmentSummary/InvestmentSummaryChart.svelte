<script lang="ts">
  import {Chart} from 'flowbite-svelte';
  import type {InvestmentSummary} from 'Store/engageStore';
  import {
    formatCurrency,
    getCurrentValuation,
    buildChartData,
    buildChartOptions,
  } from 'Utility/investmentSummary';

  export let investmentSummary: InvestmentSummary;

  const valuations = investmentSummary?.company_valuations || [];
  const investments = investmentSummary?.user_investments || [];
  const currencySymbol = investmentSummary?.currency_symbol || '$';

  const currentValuation = getCurrentValuation(valuations);
  const chartData = buildChartData(valuations, investments);
  const options = buildChartOptions(chartData, investments, currencySymbol);
</script>

{#if valuations.length > 0}
  <div class="mb-6">
    <div class="flex items-baseline gap-2">
      <span class="text-3xl font-bold text-gray-900"
        >{formatCurrency(currentValuation, currencySymbol)}</span
      >
    </div>
    <p class="text-sm text-gray-600 mt-1">Current Company Valuation</p>
  </div>

  <div class="chart-container">
    <Chart {options} />
  </div>
{:else}
  <div class="w-full h-80 flex items-center justify-center text-gray-500">
    <p>No chart data available</p>
  </div>
{/if}
