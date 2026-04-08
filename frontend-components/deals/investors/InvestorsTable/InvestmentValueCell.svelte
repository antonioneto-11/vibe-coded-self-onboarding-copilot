<script lang="ts">
  import {
    dollarsToString,
    type FormatCurrencyOptions,
  } from 'Utility/formatters/currency';

  export let investmentAmount: number | null | undefined;
  export let numberOfSecurities: number | null | undefined;
  export let securityPrice: string | null | undefined;
  export let options: FormatCurrencyOptions & {currency?: string} = {};
</script>

<div class="flex flex-col gap-0.5 items-end leading-snug">
  {#if investmentAmount !== null && investmentAmount !== undefined}
    <div class="text-gray-900 font-medium text-right">
      {`${(options?.currency || 'USD').toUpperCase()} $${dollarsToString(
        investmentAmount,
        options
      )}`}
    </div>
  {/if}

  {#if numberOfSecurities !== null && numberOfSecurities !== undefined}
    <div class="text-xs text-gray-600 text-right">
      Securities: {new Intl.NumberFormat('en-US', {
        maximumFractionDigits: 0,
      }).format(numberOfSecurities)}
    </div>
  {/if}

  {#if securityPrice}
    <div class="text-xs text-gray-600 text-right">Price: {securityPrice}</div>
  {/if}
</div>
