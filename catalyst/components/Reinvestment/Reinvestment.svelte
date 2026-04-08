<script lang="ts">
  import {type ReinvestmentProps, reinvestmentTvProps} from '.';
  import {integerMask} from 'Utility/formatters/mask';
  import {dollarsToString} from 'Utility/formatters/currency';
  import {BrandedPanel} from 'Catalyst/components/BrandedPanel';
  import {Button} from 'Catalyst/components/Button';

  export let showPoweredByDealmaker: ReinvestmentProps['showPoweredByDealmaker'];
  export let investorFirstName: ReinvestmentProps['investorFirstName'];
  export let companyName: ReinvestmentProps['companyName'];
  export let currentInvestmentAmount: ReinvestmentProps['currentInvestmentAmount'];
  export let currentInvestmentCurrency: ReinvestmentProps['currentInvestmentCurrency'];
  export let currentInvestmentCurrencySymbol: ReinvestmentProps['currentInvestmentCurrencySymbol'];
  export let currentNumberOfShares: ReinvestmentProps['currentNumberOfShares'];
  export let singularSecurityType: ReinvestmentProps['singularSecurityType'];
  export let pluralSecurityType: ReinvestmentProps['pluralSecurityType'];
  export let onInvestMoreClick: ReinvestmentProps['onInvestMoreClick'];

  $: reinvestmentTvSlots = reinvestmentTvProps();

  $: pluralizedSecurityType =
    currentNumberOfShares === 1
      ? singularSecurityType.toLowerCase()
      : pluralSecurityType.toLowerCase();
</script>

<BrandedPanel {showPoweredByDealmaker}>
  <p slot="header">Welcome back, {investorFirstName}</p>
  <div class={reinvestmentTvSlots.content()} data-testid="reinvestment-content">
    <Button
      label="Invest More"
      class={reinvestmentTvSlots.investMoreButton()}
      data-testid="reinvestment-invest-more-button"
      on:click={onInvestMoreClick}
    />
    <p
      class={reinvestmentTvSlots.currentInvestmentMessage()}
      data-testid="reinvestment-current-investment-message"
    >
      Your current investment in {companyName} is<br />
      {currentInvestmentCurrencySymbol}{dollarsToString(
        currentInvestmentAmount,
        {removeZeroCents: true}
      )}
      {currentInvestmentCurrency} for {integerMask(currentNumberOfShares)}
      {pluralizedSecurityType}.
    </p>
  </div>
</BrandedPanel>
