<script lang="ts">
  import {
    currentStep,
    deal,
    dealId,
    hasSubmittedPromotion,
    jwtToken,
    Step,
    storedInvestorId,
  } from 'Store/InvestorFlowStore';
  import {incentivePlans} from 'Store/deals/incentivePlan';
  import {
    getIncentiveTiersStore,
    incentiveTierStore,
  } from 'Store/incentiveTierStore';
  import {shouldShowFreeShareCodes} from 'Utility/deals/incentive_tier/flags';

  import {
    closeReinvestmentFlow,
    reinvestmentInfo,
  } from 'Utility/ibex/checkouts/reinvestment';
  import {startReinvestmentFlow} from 'Utility/ibex/checkouts/reinvestment';
  import {startAmountSelectionExperiment} from 'Utility/investorFlow/investorFlowAPI';

  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import ProductPageForm from 'Components/InvestorFlow/v2/Components/LeftContainer/ProductPageForm.svelte';
  import Reinvestment from 'Catalyst/components/Reinvestment/Reinvestment.svelte';

  $: companyName = $deal?.company?.name;
  $: investorFirstName = $reinvestmentInfo.previousInvestment.firstName;
  $: currentInvestmentAmount =
    $reinvestmentInfo.previousInvestment.totalInvestmentAmount;
  $: currentNumberOfShares =
    $reinvestmentInfo.previousInvestment.totalNumberOfSecurities;

  const onInvestMoreClick = async () => {
    await startReinvestmentFlow($dealId, $storedInvestorId);

    await startAmountSelectionExperiment($dealId, $storedInvestorId);
    await incentivePlans.loadInvestor($dealId, $jwtToken);
    await getIncentiveTiersStore(
      String($dealId),
      $deal?.feature_flags || {},
      true
    );

    closeReinvestmentFlow.set(true);

    const nextStep = shouldShowFreeShareCodes(
      $deal?.feature_flags || {},
      $hasSubmittedPromotion,
      $incentiveTierStore.items
    )
      ? Step.INCENTIVE_TIER
      : Step.INVESTMENT_AMOUNT;
    currentStep.set(nextStep);
  };
</script>

<div class="flex justify-center items-center w-full">
  {#if $closeReinvestmentFlow}
    <ProductPageForm headerText="" />
  {:else}
    <CatalystApp>
      <Reinvestment
        showPoweredByDealmaker={false}
        {companyName}
        {investorFirstName}
        {currentInvestmentAmount}
        currentInvestmentCurrency={$deal?.currency}
        currentInvestmentCurrencySymbol={$deal?.currency_symbol}
        {currentNumberOfShares}
        singularSecurityType={$deal?.singularize_security_type}
        pluralSecurityType={$deal?.security_type}
        {onInvestMoreClick}
      />
    </CatalystApp>
  {/if}
</div>
