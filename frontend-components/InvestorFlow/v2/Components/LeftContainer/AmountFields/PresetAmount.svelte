<script lang="ts">
  import {numberOfSecurities} from 'Utility/investorFlow/v2/amountSelection';
  import {incentivePlans} from 'Store/deals/incentivePlan';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import {centsToString} from 'Utility/formatters/currency';
  import {integerMask} from 'Utility/formatters/mask';

  export let amount: number; // In cents
  export let pricePerSecurity: number; // In cents
  export let exchangePrice: boolean;
  export let hideUnitConverter: boolean;
  export let currencySymbol: string;
  export let numSecurities: number;

  $: finalPrice =
    $incentivePlans?.final_price?.amount_cents || pricePerSecurity;
  $: fullPrice = $incentivePlans?.full_price?.amount_cents;
  $: originalNumberOfSecurities = numberOfSecurities(amount, fullPrice);
  $: originalInvestmentAmount =
    numberOfSecurities(amount, finalPrice) * fullPrice;

  $: hasIncentive = !!$incentivePlans?.effective_tier || finalPrice < fullPrice;

  $: amountMatches = numSecurities === originalNumberOfSecurities;
  $: mappings = {
    '--button-compound-variants-style-tonal-and-semantic-brand-base-bg-color':
      '--dm-bg-secondary-color',
    '--button-compound-variants-style-tonal-and-semantic-brand-and-state-hover-base-bg-color':
      '--dm-bg-secondary-color',
    '--button-compound-variants-style-tonal-and-semantic-brand-and-state-focus-base-bg-color':
      '--dm-bg-secondary-color',
    '--button-compound-variants-style-tonal-and-semantic-brand-and-state-active-base-bg-color':
      '--dm-bg-secondary-color',
    '--button-compound-variants-style-tonal-and-semantic-brand-label-color':
      '--dm-text-primary-color',
    '--button-slots-base-border-radius': '9999px',
  };

  $: selectedMappings = {
    '--button-compound-variants-style-tonal-and-semantic-brand-base-bg-color':
      '--palettes-brand-color-150',
    '--button-variants-style-tonal-surface-disabled':
      '--palettes-brand-color-150',
    '--button-compound-variants-style-tonal-and-semantic-brand-and-state-hover-base-bg-color':
      '--palettes-brand-color-200',
    '--button-compound-variants-style-tonal-and-semantic-brand-and-state-focus-base-bg-color':
      '--palettes-brand-color-200',
    '--button-compound-variants-style-tonal-and-semantic-brand-and-state-active-base-bg-color':
      '--palettes-brand-color-200',
    '--button-compound-variants-style-tonal-and-semantic-brand-label-color':
      '--palettes-brand-color-800',
    '--button-slots-base-border-radius': '9999px',
  };
</script>

{#key numSecurities}
  <CatalystStyleOverwrite
    mappings={amountMatches ? selectedMappings : mappings}
  >
    <div class="selected-button-wrapper">
      <Button
        class={`w-full ${
          amountMatches ? 'selected-button' : 'unselected-button'
        }`}
        on:click
        data-testid="preset-amount-{amount}"
        style="tonal"
      >
        <div class="text-center" class:selected-text={amountMatches}>
          {#if !exchangePrice && hasIncentive}
            <s data-testid="original-investment-amount-{amount}"
              >{currencySymbol}{centsToString(originalInvestmentAmount, {
                removeZeroCents: true,
              })}</s
            >
          {/if}
          <span data-testid="investment-amount-{amount}"
            >{currencySymbol}{centsToString(amount, {
              removeZeroCents: true,
            })}</span
          >
        </div>
        {#if !hideUnitConverter}
          <div>&#9679</div>
          <div class:selected-text={amountMatches}>
            {#if exchangePrice && hasIncentive}
              <s data-testid="original-number-of-securities-{amount}"
                >{integerMask(originalNumberOfSecurities)}</s
              >
            {/if}
            <span data-testid="number-of-securities-{amount}"
              >{integerMask(numberOfSecurities(amount, finalPrice))}</span
            >
          </div>
        {/if}
      </Button>
    </div>
  </CatalystStyleOverwrite>
{/key}

<style>
  .selected-button-wrapper {
    width: 100%;
    & :global(.selected-button) {
      border: 1px solid var(--dm-primary-color, var(--palettes-brand-color-400));
    }
    & :global(.unselected-button) {
      border: none;
    }
  }
</style>
