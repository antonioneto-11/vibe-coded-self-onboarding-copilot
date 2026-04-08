<script lang="ts">
  import {getContext, onMount} from 'svelte';
  import {integerMask, dollarMask} from 'Utility/formatters/mask';
  import {centsToString} from 'Utility/formatters/currency';
  import {
    deal,
    dealFlags,
    investor,
    openSectionGivenInvestorCheckoutState,
    updateInvestmentAmount,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {
    newNumberSecurities,
    investmentAmountConfirmationIsOpen,
    closeInvestmentAmountConfirmation,
  } from 'Store/ibex/checkouts/investmentAmountStore';
  import AmountForm from 'Components/ibex/checkouts/sections/InvestmentAmount/AmountForm.svelte';
  import ClosedState from 'Components/ibex/checkouts/sections/InvestmentAmount/ClosedState.svelte';
  import ButtonSpinner from 'Components/Common/Form/ButtonSpinner.svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import ConfirmationModal from 'Components/ibex/checkouts/sections/InvestmentAmount/ConfirmationModal.svelte';
  import CoinsIcon from 'Components/Common/icons/Coins.svelte';
  import ExclamationMarkIcon from 'Components/Common/icons/ExclamationMark.svelte';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import {investorIncentivePlan} from 'Store/deals/investors/incentivePlanStore';
  import RoundedMessage from 'Components/ibex/checkouts/sections/InvestmentAmount/RoundedMessage.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import {getInvestorIncentiveTierStore} from 'Store/incentiveTierStore';

  export let id: string;
  export let opened: boolean;
  export let openSection: Function;
  export let scrollToSection: Function;

  let isModified: boolean = false;
  let isLoading: boolean = false;
  let lessThanMin: boolean = false;
  let moreThanMax: boolean = false;

  const investorCheckoutContext = getContext<{
    updateAvailableSections: () => void;
  }>('investorCheckout');

  const handleOnFinish = async (): Promise<void> => {
    isLoading = true;
    await updateInvestmentAmount({
      number_of_securities: $newNumberSecurities,
    });
    investorCheckoutContext?.updateAvailableSections();
    openSectionGivenInvestorCheckoutState();

    // Reload investor incentive plan to get updated saved amount for label
    await Promise.all([
      investorIncentivePlan.reload($investor.id, $deal?.id),
      getInvestorIncentiveTierStore($deal?.id, $dealFlags, $investor.id),
    ]);

    isLoading = false;
  };

  const securitiesMessage = (securities: number): string =>
    `(${integerMask(securities)} ${$deal?.security_type})`;

  onMount(() => {
    investorIncentivePlan.load($investor.id, $deal?.id);
  });

  $: investorPlan = $investorIncentivePlan[$investor?.id];
  $: securityPrice = investorPlan?.final_price?.amount_cents
    ? investorPlan.final_price.amount_cents
    : Number($deal?.price_per_security);

  $: minimumNumberOfSecurity = Math.floor(
    $deal?.minimum_investment / securityPrice
  );

  $: maximumNumberOfSecurity = Math.floor(
    $deal?.maximum_investment / securityPrice
  );

  $: minimumInvestmentText = `Minimum investment amount is ${
    $deal?.currency
  } ${dollarMask($deal?.minimum_investment / 100, $deal?.currency_symbol)}`;

  $: minimumAdvise = hideUnitConverter
    ? minimumInvestmentText
    : `${minimumInvestmentText} ${securitiesMessage(minimumNumberOfSecurity)}`;

  $: maximumInvestmentText = `Maximum investment amount is ${
    $deal?.currency
  } ${dollarMask($deal?.maximum_investment / 100, $deal?.currency_symbol)}`;

  $: maximumAdvise = hideUnitConverter
    ? maximumInvestmentText
    : `${maximumInvestmentText} ${securitiesMessage(maximumNumberOfSecurity)}`;

  $: disableContinue = lessThanMin || moreThanMax || !isModified;

  $: hideUnitConverter = $deal?.feature_flags?.hide_flow_unit_converter;

  $: conversionText = hideUnitConverter
    ? `${$deal?.singularize_security_type} Offering`
    : `1 ${$deal?.singularize_security_type} = ${$deal.currency_symbol}${centsToString(securityPrice, {maximumFractionDigits: 3})} ${$deal?.currency}`;

  const confirmAmount = async (): Promise<void> => {
    await handleOnFinish();
    closeInvestmentAmountConfirmation();
  };
</script>

<div data-testid="container-{id}-section">
  {#if opened && !$investmentAmountConfirmationIsOpen}
    <SlideWrapper on:introend={() => scrollToSection()}>
      <div class="flex flex-col my-3" data-testid="{id}-opened-state">
        <div class="grid gap-2">
          <div class="flex">
            <CoinsIcon />
            <p
              class="ml-1 my-0 text-explanation"
              data-testid="calculation-text-explanation"
            >
              {conversionText}
            </p>
          </div>
          <div>
            {#if !hideUnitConverter}
              <RoundedMessage />
            {/if}
          </div>
        </div>
        <div>
          <AmountForm
            currency={$deal?.currency}
            minimumInvestment={$deal?.minimum_investment}
            maximumInvestment={$deal?.maximum_investment}
            pricePerSecurity={securityPrice}
            bind:lessThanMin
            bind:isModified
            bind:moreThanMax
          />

          {#if isModified && (lessThanMin || moreThanMax)}
            <div
              class="flex mt-2 error-explanation"
              data-testid="{id}-error-explanation"
            >
              <ExclamationMarkIcon />
              <p class="ml-1">
                {lessThanMin ? minimumAdvise : maximumAdvise}
              </p>
            </div>
          {/if}
        </div>
        <div>
          <CatalystStyleOverwrite>
            <Button
              id="{id}-finish"
              data-testid="button-{id}-finish"
              label="Continue"
              class="w-full my-1"
              disabled={disableContinue}
              on:click={handleOnFinish}
              type="submit"
            >
              <div>
                {#if isLoading}
                  <ButtonSpinner />
                {/if}
                Continue
              </div>
            </Button>
          </CatalystStyleOverwrite>
        </div>
      </div>
    </SlideWrapper>
  {:else}
    <ClosedState idSection={id} {openSection} {hideUnitConverter} />
  {/if}

  <ConfirmationModal
    isOpen={$investmentAmountConfirmationIsOpen}
    currency={$deal?.currency}
    minimumInvestment={$deal?.minimum_investment}
    maximumInvestment={$deal?.maximum_investment}
    pricePerSecurity={securityPrice}
    bind:lessThanMin
    bind:isModified
    bind:moreThanMax
    {disableContinue}
    {isLoading}
    onClose={() => closeInvestmentAmountConfirmation()}
    onConfirm={confirmAmount}
  />
</div>

<style lang="postcss">
  .error-explanation {
    font-weight: 500;
    font-size: 0.875rem;
    color: var(--dm-text-error-color, var(--palettes-error-500, #b42318));
  }
</style>
