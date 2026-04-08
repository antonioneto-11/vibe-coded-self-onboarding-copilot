<script lang="ts">
  import {amountTooltip} from 'Store/InvestorFlowStore';
  import OrientedTooltip from 'Components/InvestorFlow/OrientedTooltip.svelte';

  export let value: number;
  export let showError: boolean = false;
  export let errorMessage: string = 'Invalid input';
  export let currencyCode: string = 'USD';
  export let currencySymbol: string = '$';
  export let showTooltip: boolean = false;
</script>

<div class="main-container" data-testid="currency-input-main">
  {#if showTooltip}
    <OrientedTooltip
      tooltipText={errorMessage}
      position="top"
      error={showError}
      isFocused={$amountTooltip}
    />
  {/if}
  <div class="input-container">
    <span
      class="input-side-section currency-symbol"
      class:field-danger={showError}>{currencySymbol}</span
    >
    <input
      type="number"
      class="number-input"
      data-testid="currency-input"
      bind:value
      class:field-danger={showError}
      on:focus={() => amountTooltip.set(true)}
      on:blur={() => amountTooltip.set(false)}
      id="investment_amount"
    />
    <span
      class="input-side-section currency-code"
      class:field-danger={showError}>{currencyCode}</span
    >
  </div>
</div>

<style>
  /* Chrome, Safari, Edge, Opera */
  input::-webkit-outer-spin-button,
  input::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  /* Firefox */
  input[type='number'] {
    -moz-appearance: textfield;
  }

  .main-container {
    width: 100%;
  }

  .main-container {
    & :global(.cross) {
      margin-left: 15.7rem;
      margin-top: 0.57rem;
    }
  }

  .input-container {
    display: table;
    width: 100%;
  }

  .number-input {
    float: left;
    display: table-cell;
    padding: 0.5rem 1rem;
    border: 1px solid #d9d9d9;
    border-width: 1px 0 1px 0;
    width: 100%;
    line-height: inherit;
    margin: 0;
  }

  input:focus {
    outline: none;
    cursor: text;
  }

  .input-side-section {
    display: table-cell;
    padding: 0.375rem 0.75rem;
    text-align: center;
    vertical-align: middle;
    background-color: #f5f5f5;
    border: 1px solid #d9d9d9;
  }

  .currency-symbol {
    border-radius: 0.25rem 0 0 0.25rem;
    border-right: 0;
  }

  .currency-code {
    border-radius: 0 0.25rem 0.25rem 0;
    border-left: 0;
  }

  .field-danger {
    border-color: red;
  }
</style>
