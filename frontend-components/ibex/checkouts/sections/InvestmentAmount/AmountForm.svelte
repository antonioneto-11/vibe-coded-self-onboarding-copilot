<script lang="ts">
  import {onDestroy} from 'svelte';
  import isMobile from 'is-mobile';
  import {getGapClass} from 'Catalyst/components/ThemeContext';

  import {
    newInvestmentAmount,
    newNumberSecurities,
  } from 'Store/ibex/checkouts/investmentAmountStore';
  import {mappedSections, SectionsId} from 'Store/ibex/checkouts/sectionsStore';
  import {
    isLessThanMinInvestment,
    isMoreThanMaxInvestment,
  } from 'Store/InvestorFlowStore';
  import {deal, investor} from 'Store/ibex/checkouts/investorCheckoutStore';

  import {dollarMaskOption} from 'Utility/formatters/mask';
  import {integerMaskOption} from 'Utility/formatters/mask';

  import Banner from 'Components/IncentivePlan/Banner.svelte';
  import MaskedInput from 'Catalyst/components/MaskedInput/MaskedInput.svelte';

  export let minimumInvestment: number;
  export let maximumInvestment: number;
  export let pricePerSecurity: number;
  export let currency: string;
  export let lessThanMin: boolean = false;
  export let moreThanMax: boolean = false;
  export let isModified: boolean = false;

  let numSecurities: string = String($investor?.number_of_securities);
  let maskedValue: string = String($investor?.investment_amount);
  let lastStoreSecurities = $investor?.number_of_securities;
  let lastStoreAmount = $investor?.investment_amount;

  const unsubscribe = investor.subscribe(val => {
    if (val.number_of_securities !== lastStoreSecurities) {
      lastStoreSecurities = val.number_of_securities;
      numSecurities = String(val.number_of_securities);
    }
    if (val.investment_amount !== lastStoreAmount) {
      lastStoreAmount = val.investment_amount;
      maskedValue = String(val.investment_amount);
    }
  });

  onDestroy(() => {
    unsubscribe();
  });

  $: lessThanMin =
    ($newInvestmentAmount &&
      isLessThanMinInvestment($newInvestmentAmount, minimumInvestment / 100)) ||
    $newInvestmentAmount === 0 ||
    Number(numSecurities) === 0;

  $: moreThanMax =
    !!Number(maskedValue) &&
    isMoreThanMaxInvestment(Number(maskedValue), maximumInvestment / 100);

  $: showError = isModified && (lessThanMin || moreThanMax);

  const updateNumSecurities = (): void => {
    const updatedSecurities = Math.ceil(
      (Number(maskedValue) * 100) / pricePerSecurity
    );
    numSecurities = String(updatedSecurities);
    $newNumberSecurities = updatedSecurities;
  };

  const updateAmount = (): void => {
    const updatedAmount =
      Math.ceil(Number(numSecurities) * pricePerSecurity) / 100;
    maskedValue = String(updatedAmount);
  };

  const handleUpdateMoneyField = (): void => {
    if (maskedValue) {
      // We need to wait the previous priority event in order to update the amount. Tick does not work here.
      setTimeout(updateNumSecurities);
    }

    isModified = true;
  };

  const handleUpdateSharesField = (): void => {
    if (numSecurities) {
      // We need to wait the previous priority event in order to update the amount. Tick does not work here.
      setTimeout(updateAmount);
    }
    isModified = true;
  };

  $: isModified =
    $mappedSections[SectionsId.STAGE_INVESTMENT_AMOUNT]?.finished ||
    !!$newInvestmentAmount ||
    !!$newNumberSecurities;

  $: hideUnitConverter = $deal?.feature_flags?.hide_flow_unit_converter;

  $: $newInvestmentAmount = Number(maskedValue);
  $: $newNumberSecurities = Number(numSecurities);

  $: gapClass = getGapClass();
  $: showMobileStyles = isMobile();
</script>

<div>
  <div
    class="flex flex-col {showMobileStyles ? 'mt-8' : 'mt-3'} {gapClass}"
    data-testid="amount-form"
  >
    <div>
      <MaskedInput
        iMaskOptions={dollarMaskOption({
          currencySymbol: $deal?.currency_symbol,
        })}
        id="input-money-container"
        showPlaceholder={true}
        {...showMobileStyles
          ? {label: `Amount in ${currency}`}
          : {placeholder: `Amount in ${currency}`}}
        bind:value={maskedValue}
        invalid={showError}
        inputTestId="input-money-container"
        on:input={handleUpdateMoneyField}
        unmask
      />
    </div>
    <div>
      {#if !hideUnitConverter}
        <MaskedInput
          iMaskOptions={integerMaskOption}
          showPlaceholder={true}
          {...showMobileStyles
            ? {label: 'Quantity'}
            : {placeholder: 'Quantity'}}
          bind:value={numSecurities}
          invalid={showError}
          on:input={handleUpdateSharesField}
          unmask
          id="input-securities-container"
          inputTestId="input-securities-container"
        />
      {/if}
    </div>
    <div data-testid="incentive-banner">
      <Banner dealId={$deal?.id} />
    </div>
  </div>
</div>
