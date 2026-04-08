<script lang="ts">
  import isMobile from 'is-mobile';
  import SlideLocalWrapper from 'Components/Common/Transitions/SlideLocalWrapper.svelte';
  import {
    amounts,
    deal,
    isLessThanMinInvestment,
    isMoreThanMaxInvestment,
    patchUpdateInvestor,
    personalInfo,
    isPresetSharesExperimentEnabled,
    investor,
    dealExperiments,
  } from 'Store/InvestorFlowStore';
  import {whiteLabeling} from 'Store/WhiteLabelStore';
  import {
    numberOfSecurities,
    investmentAmount,
  } from 'Utility/investorFlow/v2/amountSelection';
  import type {CssColor} from 'Catalyst/utility/theme';

  import Form from 'Components/Common/Form/Form.svelte';
  import SwitchVertical from 'Components/Common/icons/Switch.svelte';
  import MoneyField from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountFields/MoneyField.svelte';
  import SharesField from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountFields/SharesField.svelte';
  import PresetAmount from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountFields/PresetAmount.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import SectionNotice from 'Catalyst/components/SectionNotice/SectionNotice.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import Userpilot from 'Components/ExternalScripts/Userpilot.svelte';
  import MinimumAmountReachedMessage from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountSelection/Messages/MinimumAmountReached.svelte';
  import MinimumAmountMessage from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountSelection/Messages/MinimumAmount.svelte';
  import MaximumAmountReachedMessage from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountSelection/Messages/MaximumAmountReached.svelte';
  import InvalidAmountMessage from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountSelection/Messages/InvalidAmount.svelte';
  import AmountSelectionV2 from 'Components/InvestorFlow/v2/Components/LeftContainer/AmountSelectionV2.svelte';
  import {environmentVariables} from 'Store/environment';
  import {InvestorCheckoutState} from 'Store/ibex/checkouts/sectionsStore';

  export let minimum_investment: number; // In cents
  export let maximum_investment: number; // In cents
  export let price_per_security: number; // In cents
  export let currency: string;
  export let customInvestmentAmount: number = $amounts[0] || 0; // In cents

  let numSecurities: number = numberOfSecurities(
    Number(customInvestmentAmount),
    price_per_security
  );
  let exchangePrice: boolean = !isPresetSharesExperimentEnabled();
  let moreThanMax: boolean = false;
  let maskedValue: string = String(customInvestmentAmount / 100); // In dollars for display purpose
  let lessThanMin: boolean = false;
  let willBeRounded: boolean = false;
  let firstMount: boolean = true;
  $: hideUnitConverter = $deal?.feature_flags?.hide_flow_unit_converter;

  $: userPilotToken = $environmentVariables.INVESTOR_USER_PILOT_TOKEN;
  $: showUserPilot =
    $investor?.id && $deal.feature_flags.enable_user_pilot && userPilotToken;
  const handlerExchangePrice = () => {
    exchangePrice = !exchangePrice;
  };

  const updateNumberOfSecurities = (): void => {
    const updatedSecurities = numberOfSecurities(
      Number(maskedValue) * 100,
      price_per_security
    );

    numSecurities = updatedSecurities;
    customInvestmentAmount = investmentAmount(
      numSecurities,
      price_per_security
    );
  };

  const onMoneyClickOrBlur = (amount: number) => {
    // Update the value displayed on blur for input
    maskedValue = String(amount / 100);
    updateNumberOfSecurities();
  };

  const onHandleMoneyInput = (): void => {
    updateNumberOfSecurities();
    firstMount = false;
  };

  $: existingMinimumInvestment =
    $deal.minimum_investment !== 0 && $deal.minimum_investment !== null;

  $: lessThanMin = isLessThanMinInvestment(
    customInvestmentAmount,
    minimum_investment
  );

  $: moreThanMax = isMoreThanMaxInvestment(
    customInvestmentAmount,
    maximum_investment
  );

  $: willBeRounded =
    exchangePrice && customAmountRounded !== Number(maskedValue);

  $: emptyDealPresets =
    $deal.preset_amount.primary === null || $deal.preset_amount.primary === 0;

  $: canShowMinimumError =
    (emptyDealPresets && !firstMount) || !emptyDealPresets;

  $: customAmountRounded = Math.ceil(customInvestmentAmount) / 100;

  $: disableSendInvitationBtn = !(
    $personalInfo.investment_amount >= $deal.minimum_investment &&
    !isMoreThanMaxInvestment(
      $personalInfo.investment_amount,
      $deal.maximum_investment
    ) &&
    $personalInfo.investment_amount > 0
  );

  $: if (customInvestmentAmount) {
    $personalInfo.investment_amount = customInvestmentAmount;
  }

  $: brandColor = $whiteLabeling.primary_color as CssColor;

  updateNumberOfSecurities();
  const submitInvestor = async (): Promise<void> => {
    await patchUpdateInvestor();
  };
  const mappings = {
    '--button-variants-style-filled-surface-default': '--dm-bg-secondary-color',
    '--button-variants-style-filled-surface-hover': '--dm-bg-secondary-color',
    '--button-variants-style-filled-surface-focus': '--dm-bg-secondary-color',
    '--button-variants-style-filled-surface-active': '--dm-bg-secondary-color',
    '--button-variants-style-filled-on-surface-default':
      '--dm-text-primary-color',
    '--button-base-border-radius': '9999px',
  };

  const investorName = $deal.setting.separate_name_fields
    ? [$personalInfo.first_name, $personalInfo.last_name]
        .filter(n => n)
        .join(' ')
    : $personalInfo.name;

  $: showUpdatedAmountSection = $dealExperiments.displayAmountSelectionUpdates;
  $: showMobileStyles = isMobile();
</script>

<CatalystApp {brandColor}>
  {#if showUpdatedAmountSection}
    <AmountSelectionV2 onSubmit={submitInvestor} />
  {:else}
    <Form on:submit={submitInvestor}>
      <div
        class="amount-container"
        style:--primary-color={brandColor}
        data-testid="amount-selection"
      >
        <div class="section-heading">How much would you like to invest?</div>

        <div>
          {#if exchangePrice}
            <div
              class="flex gap-3 align-items-start"
              data-testid="custom-amount-button"
            >
              <MoneyField
                bind:maskedValue
                {numSecurities}
                {customInvestmentAmount}
                {hideUnitConverter}
                forceDecimals={false}
                on:input={() => setTimeout(onHandleMoneyInput)}
              />

              {#if !hideUnitConverter}
                <CatalystStyleOverwrite {mappings}>
                  <Button
                    class="rounded-[0.5rem] {showMobileStyles
                      ? 'w-14 h-14'
                      : 'w-10 h-10'} p-0"
                    data-testid="switch-button"
                    on:click={() => handlerExchangePrice()}
                    on:keydown={() => handlerExchangePrice()}
                    type="button"
                  >
                    <SwitchVertical />
                  </Button>
                </CatalystStyleOverwrite>
              {/if}
            </div>
          {:else}
            <div
              class="flex gap-3 align-items-start"
              data-testid="shares-input-container"
            >
              <SharesField
                bind:customInvestmentAmount
                bind:maskedValue
                bind:numSecurities
                {price_per_security}
              />
              <CatalystStyleOverwrite {mappings}>
                <Button
                  class="rounded-[0.5rem] {showMobileStyles
                    ? 'w-14 h-14'
                    : 'w-10 h-10'} p-0"
                  data-testid="switch-button"
                  on:click={() => handlerExchangePrice()}
                  on:keydown={() => handlerExchangePrice()}
                  type="button"
                >
                  <SwitchVertical />
                </Button>
              </CatalystStyleOverwrite>
            </div>
          {/if}
        </div>
        {#if lessThanMin && canShowMinimumError}
          <SlideLocalWrapper>
            <SectionNotice
              class="mt-2"
              data-testid="minimum-amount-reached-notice"
            >
              <MinimumAmountReachedMessage />
            </SectionNotice>
          </SlideLocalWrapper>
        {/if}
        {#if existingMinimumInvestment}
          <div
            class="invalid-amount-message alert-message"
            data-testid="minimum-investment-amount-message"
          >
            <MinimumAmountMessage
              minimumInvestment={$deal.minimum_investment}
              currencySymbol={$deal.currency_symbol}
            />
          </div>
        {/if}
        {#if moreThanMax}
          <SlideLocalWrapper>
            <div
              class="invalid-amount-message alert-message"
              data-testid="maximum-amount-reached-message"
            >
              <MaximumAmountReachedMessage
                {currency}
                maximumInvestment={maximum_investment}
                currencySymbol={$deal.currency_symbol}
              />
            </div>
          </SlideLocalWrapper>
        {:else if willBeRounded}
          <div
            class="invalid-amount-message alert-message"
            data-testid="invalid-amount-message"
          >
            <InvalidAmountMessage
              {currency}
              {customAmountRounded}
              currencySymbol={$deal.currency_symbol}
            />
          </div>
        {/if}

        <div class="amounts" data-testid="preset-amount-input">
          {#each $amounts as amount}
            <PresetAmount
              currencySymbol={$deal.currency_symbol}
              {amount}
              pricePerSecurity={price_per_security}
              {numSecurities}
              {hideUnitConverter}
              {exchangePrice}
              on:click={() => onMoneyClickOrBlur(amount)}
            />
          {/each}
        </div>
      </div>

      <div class="mt-8">
        <CatalystStyleOverwrite>
          <Button
            label="Continue"
            class="w-full"
            type="button"
            disabled={disableSendInvitationBtn}
            on:click={submitInvestor}
            data-testid="submit"
          />
        </CatalystStyleOverwrite>
      </div>
    </Form>
  {/if}
</CatalystApp>

{#if showUserPilot}
  <Userpilot
    token={userPilotToken}
    investorId={$investor.id}
    {investorName}
    investorEmail={$personalInfo.email}
    investorCreatedAt={$investor.created_at}
    investorCheckoutState={InvestorCheckoutState.INVESTMENT_AMOUNT}
  />
{/if}

<style lang="postcss">
  .invalid-amount-message {
    text-align: center;
    text-wrap: wrap;
    font-weight: 400;
    font-size: 1rem;
    line-height: 1.25rem;
    color: var(--dm-text-secondary-color, var(--palettes-neutral-575, #667085));
  }

  .alert-message {
    text-align: left;
    font-size: 0.875rem;
    margin-bottom: 0.5rem;
    margin-top: 0.5rem;
  }

  .amount-container {
    margin-top: 2rem;
    & .section-heading {
      font-weight: 600;
      font-size: 1.4rem;
      line-height: 2rem;
      color: var(--dm-text-primary-color, var(--palettes-neutral-950, #101828));
      margin-bottom: 1.75rem;
      text-align: center;
      text-transform: none;
    }
  }
  .amounts {
    display: flex;
    gap: 1rem;
    white-space: nowrap;
    margin-top: 2rem;
    align-items: stretch;
    flex-direction: column;
  }
</style>
