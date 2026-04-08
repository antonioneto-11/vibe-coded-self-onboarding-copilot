<script lang="ts">
  import {debounce} from 'lodash';

  import {personalInfo, deal, dealId, jwtToken} from 'Store/InvestorFlowStore';
  import {
    amountSelection,
    formInvestmentAmount,
    formNumberOfSecurities,
  } from 'Store/investorFlow/amountSelectionV2';

  import {dollarMaskOption, integerMaskOption} from 'Utility/formatters/mask';

  import MaskedInput from 'Catalyst/components/MaskedInput/MaskedInput.svelte';
  import InputButton from 'Catalyst/components/InputButton/InputButton.svelte';

  export let exchangePrice: boolean;
  export let onExchangePriceChange: () => void;

  let previousFormInvestmentAmount = '';
  let previousFormNumberOfSecurities = '';

  const onInvestmentAmountChange = async () => {
    if (Number(previousFormInvestmentAmount) === Number($formInvestmentAmount))
      return;

    previousFormInvestmentAmount = $formInvestmentAmount;
    amountSelection.setLoading(true);

    debouncedHandleInvestmentAmountChange();
  };

  const debouncedHandleInvestmentAmountChange = debounce(async () => {
    await amountSelection.load($dealId, $jwtToken, {
      investment_amount: Number($formInvestmentAmount),
    });

    formNumberOfSecurities.set(String($amountSelection.baseShares));
    $personalInfo.investment_amount =
      $amountSelection.finalInvestmentAmount.amountCents;
  }, 1000);

  const onNumberOfSecuritiesChange = async () => {
    if (
      Number(previousFormNumberOfSecurities) === Number($formNumberOfSecurities)
    )
      return;

    previousFormNumberOfSecurities = $formNumberOfSecurities;
    amountSelection.setLoading(true);

    debouncedHandleNumberOfSecuritiesChange();
  };

  const debouncedHandleNumberOfSecuritiesChange = debounce(async () => {
    await amountSelection.load($dealId, $jwtToken, {
      number_of_securities: Number($formNumberOfSecurities),
    });

    formInvestmentAmount.set(
      String($amountSelection.baseInvestmentAmount.amount)
    );
    $personalInfo.investment_amount =
      $amountSelection.finalInvestmentAmount.amountCents;
  }, 1000);

  const onSwitchButtonClick = () => {
    previousFormInvestmentAmount = '';
    previousFormNumberOfSecurities = '';

    onExchangePriceChange();
  };

  $: singularSecurityType = $deal.singularize_security_type || 'Share';
  $: pluralSecurityType = $deal.security_type || 'Shares';

  $: pluralizedSecurityType =
    $amountSelection.baseShares === 1
      ? singularSecurityType.toLowerCase()
      : pluralSecurityType.toLowerCase();

  $: amountSwitchButtonLabel =
    $amountSelection.baseShares > 0
      ? `${$amountSelection.baseShares} ${pluralizedSecurityType}`
      : pluralSecurityType;

  $: securitiesSwitchButtonLabel =
    $amountSelection.baseInvestmentAmount.amount > 0
      ? $amountSelection.baseInvestmentAmount.formattedAmount
      : 'Amount';

  $: hideUnitConverter = $deal?.feature_flags?.hide_flow_unit_converter;
</script>

<div data-testid="amount-selection-v2-form">
  {#if exchangePrice}
    <MaskedInput
      inputTestId="investment-amount-masked-input"
      class="p-0"
      iMaskOptions={dollarMaskOption()}
      bind:value={$formInvestmentAmount}
      placeholder="Enter your amount"
      showPlaceholder
      on:change={onInvestmentAmountChange}
      unmask
    >
      <svelte:fragment slot="suffix">
        {#if !hideUnitConverter}
          <InputButton
            label={amountSwitchButtonLabel}
            leadingIcon="sync_alt"
            on:click={onSwitchButtonClick}
          />
        {/if}
      </svelte:fragment>
    </MaskedInput>
  {:else}
    <MaskedInput
      inputTestId="number-of-securities-masked-input"
      class="p-0"
      iMaskOptions={integerMaskOption}
      bind:value={$formNumberOfSecurities}
      placeholder="Enter number of {pluralSecurityType.toLowerCase()}"
      showPlaceholder
      on:change={onNumberOfSecuritiesChange}
      unmask
    >
      <svelte:fragment slot="suffix">
        {#if !hideUnitConverter}
          <InputButton
            label={securitiesSwitchButtonLabel}
            leadingIcon="sync_alt"
            on:click={onSwitchButtonClick}
          />
        {/if}
      </svelte:fragment>
    </MaskedInput>
  {/if}

  {#if !hideUnitConverter || $amountSelection.minimumInvestmentAmount.formattedAmount}
    <div class="flex text-xs font-normal text-[--palettes-neutral-400] mt-1">
      {#if !hideUnitConverter}
        <p data-testid="price-per-security-info" class="lowercase">
          {$amountSelection.baseSharePrice.formattedAmount} /
          {singularSecurityType.toLowerCase()}
        </p>
      {/if}
      {#if $amountSelection.minimumInvestmentAmount.formattedAmount}
        <p data-testid="minimum-investment-amount-info" class="ml-auto">
          Min. investment {$amountSelection.minimumInvestmentAmount
            .formattedAmount}
        </p>
      {/if}
    </div>
  {/if}
</div>
