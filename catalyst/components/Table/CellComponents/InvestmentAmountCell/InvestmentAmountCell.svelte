<script lang="ts">
  import {
    dollarsToString,
    type FormatCurrencyOptions,
  } from 'Utility/formatters/currency';
  export let investmentAmount: number | null | undefined;
  export let isBold = true;
  export let options: FormatCurrencyOptions = {};
  export let align: 'left' | 'right' | undefined = undefined;
</script>

{#if investmentAmount !== null && investmentAmount !== undefined}
  <div
    class="text-gray-900"
    class:text-left={align === 'left'}
    class:text-right={align === 'right'}
    class:font-medium={isBold}
  >
    {`$${dollarsToString(investmentAmount, options)}`}
  </div>
{/if}
