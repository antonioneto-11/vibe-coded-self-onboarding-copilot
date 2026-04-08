<script lang="ts">
  import {CAMPAIGN_ANALYTICS} from 'Utility/ttw/campaignUtility';
  import {
    dollarsToString,
    type FormatCurrencyOptions,
  } from 'Utility/formatters/currency';

  export let name: string = '';
  export let title: string = '';
  export let value: string | number = '';

  const dollarOptions: FormatCurrencyOptions = {removeZeroCents: true};
  const moneySymbol = CAMPAIGN_ANALYTICS[name]?.moneyValue ? '$' : '';
  const computedValue =
    typeof value === 'number' ? dollarsToString(value, dollarOptions) : value;
</script>

<div class="item" data-testId="card-item-{name}">
  <h6 class="title">{title}</h6>
  {#if value !== null}
    <span class="text" data-testId="value-{name}"
      >{moneySymbol} {computedValue}</span
    >
  {:else}
    <span class="dot" data-testId="default-{name}">.</span>
  {/if}
</div>

<style lang="scss">
  .item {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-self: stretch;
    width: fit-content;
    flex-basis: 100%;

    @media screen and (min-width: 768px) {
      flex-basis: calc(50% - 0.625rem);
    }
  }

  .title {
    color: #2e9990;
    font-size: 0.75rem;
    line-height: 1.125rem;
  }

  .text {
    color: #344054;
    font-size: 1.125rem;
    line-height: 1.75rem;
    word-wrap: break-word;
  }

  .dot {
    color: #d0d5dd;
    font-size: 1.25rem;
    font-style: normal;
    font-weight: 800;
    line-height: 1.75rem;
  }
</style>
