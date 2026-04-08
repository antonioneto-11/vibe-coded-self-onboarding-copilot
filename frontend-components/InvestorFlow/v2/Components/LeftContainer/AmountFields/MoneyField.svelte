<script lang="ts">
  import {deal} from 'Store/InvestorFlowStore';
  import {incentivePlans} from 'Store/deals/incentivePlan';

  import {moneyMask} from 'Utility/investorFlow/v2/amountSelection';
  import {integerMask} from 'Utility/formatters/mask';
  import {numberOfSecurities} from 'Utility/investorFlow/v2/amountSelection';
  import MaskedInput from 'Catalyst/components/MaskedInput/MaskedInput.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';

  export let maskedValue: string;
  export let customInvestmentAmount: number = $deal.minimum_investment;
  export let numSecurities: number;
  export let forceDecimals: boolean = true;
  export let hideUnitConverter: boolean = false;

  $: investmentAmount = parseFloat(maskedValue) * 100 || customInvestmentAmount;

  $: originalNumberOfSecurities = numberOfSecurities(
    investmentAmount,
    $incentivePlans?.full_price?.amount * 100
  );

  $: showOriginalPrice =
    $incentivePlans?.full_price?.amount_cents !==
    $incentivePlans?.final_price?.amount_cents;

  const mappings = {
    '--base-input-slots-base-bg-color': '--dm-bg-secondary-color',
    '--base-input-variants-state-hover-base-bg-color':
      '--dm-bg-secondary-color',
    '--base-input-variants-state-active-base-bg-color':
      '--dm-bg-secondary-color',
    '--base-input-slots-input-value-color': '--dm-text-primary-color',
  };
</script>

<div class="flex flex-col w-full">
  <CatalystStyleOverwrite {mappings}>
    <MaskedInput
      bind:value={maskedValue}
      name="money-container"
      placeholder="Investment amount"
      iMaskOptions={moneyMask(forceDecimals, $deal.currency_symbol)}
      on:input
      unmask
      class="p-0 m-0"
      inputTestId="input-money-container"
      showPlaceholder={true}
    />
  </CatalystStyleOverwrite>
  {#if customInvestmentAmount && !hideUnitConverter}
    <p
      class="custom-investment-subtext"
      data-testid="custom-investment-subtext"
    >
      <span data-testid="number-of-securities" class="num-securities">
        <span>= </span>
        {#if showOriginalPrice}
          <s> {integerMask(originalNumberOfSecurities)}</s>
        {/if}
        <span> {integerMask(numSecurities)} {$deal.security_type}</span>
      </span>
    </p>
  {/if}
</div>

<style>
  .custom-investment-subtext {
    white-space: normal;
    font-size: 1rem;
    margin-top: 0.75rem;
  }

  .num-securities {
    display: block;
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.5rem;
    text-align: left;
    color: var(--dm-text-secondary-color, var(--palettes-neutral-575, #667085));
  }
</style>
