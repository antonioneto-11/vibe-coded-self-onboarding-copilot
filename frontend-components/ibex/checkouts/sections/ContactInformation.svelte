<script lang="ts">
  import {
    InvestorProfileSteps,
    currentStep,
  } from 'Store/investorProfile/currentStepStore';
  import {
    deal,
    openSectionGivenInvestorCheckoutState,
    investor,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {InvestorCheckoutState} from 'Store/ibex/checkouts/sectionsStore';
  import {entity} from 'Store/ibex/checkouts/profileStore';

  import {
    dispatchInvestorProfileEvent,
    generateSteps,
  } from 'Utility/checkoutFlow/contactInformation/contactInformationUtility';

  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import ProfileList from 'Components/ibex/checkouts/sections/ContactInformation/ProfileList.svelte';
  import SelectEntity from 'Components/ibex/checkouts/sections/ContactInformation/SelectEntity.svelte';
  import CloseState from 'Components/ibex/checkouts/sections/ContactInformation/Common/CloseState.svelte';
  import loadInvestmentDetails from 'Utility/checkoutFlow/loadInvestmentDetails';
  import {openInvestmentAmountConfirmation} from 'Store/ibex/checkouts/investmentAmountStore';
  import {investorIncentivePlan} from 'Store/deals/investors/incentivePlanStore';
  import {
    getIncentiveTiersStore,
    hasActiveTiers,
  } from 'Store/incentiveTierStore';
  import {onMount} from 'svelte';

  export let opened: boolean;
  export let openSection: Function;
  export let scrollToSection: Function;

  const closeSection = async (): Promise<void> => {
    if ($investor?.id) {
      await loadInvestmentDetails($deal.id, $investor.id);
    }

    openSectionGivenInvestorCheckoutState();
    if ($investor?.id) {
      await investorIncentivePlan.reload($investor.id, $deal.id);
    }
    if (
      $investor.checkout_state === InvestorCheckoutState.INVESTMENT_AMOUNT &&
      $hasActiveTiers
    ) {
      openInvestmentAmountConfirmation();
    }

    dispatchInvestorProfileEvent({
      userId: $investor.user.id,
      firstName: $entity.firstName,
      lastName: $entity.lastName,
      email: $entity.email,
      phone: $entity.phoneNumber,
      country: $entity.countryCode,
      zipCode: $entity.postalCode,
      subTotalAmount:
        $investor?.investment_amount || $investor?.allocated_amount,
    });
  };

  $: stepsMap = generateSteps(
    {
      enableIraProfile: $investor.enable_ira_profile,
    },
    $currentStep
  );

  $: showProfileList = $currentStep !== InvestorProfileSteps.SELECT;

  $: showEntity =
    $currentStep !== InvestorProfileSteps.SELECT_TYPE &&
    $currentStep !== InvestorProfileSteps.SELECT;

  onMount(async () => {
    await getIncentiveTiersStore(
      String($deal.id),
      $deal.feature_flags || {},
      true
    );
  });
</script>

<div data-testid="contact-information-section">
  {#if opened}
    <SlideWrapper on:introend={() => scrollToSection()}>
      <div class="row">
        <div class="col-12">
          <ProfileList show={showProfileList} onFinish={() => closeSection()} />
          {#if showEntity}
            <SelectEntity />
          {/if}
          <svelte:component
            this={stepsMap[$currentStep]}
            onFinish={() => closeSection()}
          />
        </div>
      </div>
    </SlideWrapper>
  {:else}
    <SlideWrapper>
      <p class="card-text">
        <CloseState {openSection} />
      </p>
    </SlideWrapper>
  {/if}
</div>
