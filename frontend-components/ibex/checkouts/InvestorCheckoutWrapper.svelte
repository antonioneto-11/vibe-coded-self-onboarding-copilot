<!--
@component
@name InvestorCheckoutWrapper
@description Wrapper for the OCI and embedded checkout page
-->
<script lang="ts">
  import isMobile from 'is-mobile';
  import CheckoutThankYouPage from 'Components/ibex/responses/CheckoutThankYouPage.svelte';
  import InvestorCheckout from 'Components/ibex/checkouts/InvestorCheckout.svelte';
  import {checkoutStateStore} from 'Store/ibex/checkouts/checkoutStateStore';
  import {whiteLabeling} from 'Store/WhiteLabelStore';
  import type {AdditionalDocument} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {storedInvestorId, dealExperiments} from 'Store/InvestorFlowStore';
  import CheckoutIncentiveCard from 'Components/ibex/checkouts/CheckoutIncentiveCard.svelte';
  import {
    deal,
    dealFlags,
    fetchDeal,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {newStyleConfig} from 'Catalyst/components/ThemeContext';
  import {embeddedWebComponent} from 'Store/embedded/embeddedFlowStore';
  import {flagStore} from 'Utility/checkoutFlow/checkoutSubscriptions';
  import type {CssColor} from 'Catalyst/utility/theme';
  import Userpilot from 'Components/ExternalScripts/Userpilot.svelte';
  import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import {
    getReinvestmentInfo,
    reinvestmentInfo,
  } from 'Utility/ibex/checkouts/reinvestment';
  import ReinvestmentFlow from 'Components/ibex/checkouts/SectionsV2/Reinvestment/ReinvestmentFlow.svelte';
  import {fetchDeal as fetchDealFromInvestorFlowStore} from 'Store/InvestorFlowStore';
  export let additionalDocuments: AdditionalDocument[];
  export let dealId: number;
  export let dealQuicksightUid: string;
  export let investorEmail: string;
  export let memberId: number;
  export let offeringCircularUrl: string;
  export let subscriptionAgreementUrl: string;
  export let isNonPriced = false;
  export let currentUserId: number = null;
  export let user_pilot_token: string = null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  $: primaryColor = $whiteLabeling.primary_color as any;
  $: ({primary_r, primary_g, primary_b} = $whiteLabeling.primary_color_rgb);
  $: themeStyles =
    flagStore.generative_themed_checkout ||
    $deal?.feature_flags?.generative_themed_checkout
      ? '--primary: var(--palettes-brand-color-500); --primary-lighter: var(--palettes-brand-color-100);'
      : `--primary: ${primaryColor}; --primary-lighter: rgba(${primary_r}, ${primary_g}, ${primary_b}, 0.1);`;
  $: {
    if ($checkoutStateStore.isComplete) {
      storedInvestorId.clearStorage();
    }
  }
  $: shouldGenerateTheme =
    flagStore.generative_themed_checkout &&
    !$embeddedWebComponent &&
    $whiteLabeling &&
    $whiteLabeling.primary_color;
  $: brandColors = shouldGenerateTheme
    ? [
        {
          key: 'brand-color',
          value: $whiteLabeling.primary_color as CssColor,
        },
      ]
    : [];

  $: displayIncentiveCard =
    ($deal?.free_shares_deal ||
      $deal?.time_deal ||
      $deal?.loyalty_deal ||
      $deal?.volume_deal) &&
    !$checkoutStateStore.isComplete;

  $: catalystConfig = isMobile() ? newStyleConfig : undefined;

  const initializeCheckoutFlow = async () => {
    await fetchDeal(dealQuicksightUid);
    await fetchDealFromInvestorFlowStore();
    deal.update(deal => {
      return {...deal, id: dealId};
    });
    await getReinvestmentInfo(dealId, $storedInvestorId);
  };
</script>

{#await initializeCheckoutFlow() then}
  <CatalystApp brandColor={primaryColor} {catalystConfig} {brandColors}>
    <div class="checkout-wrapper">
      <div
        data-testid="investor-checkout-wrapper"
        style={themeStyles}
        class:grid-container={displayIncentiveCard &&
          !$dealExperiments.displaySteppedNavigation}
        class="flex flex-col-reverse"
      >
        {#if $reinvestmentInfo?.showReinvestFlow}
          <div class="center-item my-[5rem] self-start">
            <ReinvestmentFlow />
          </div>
        {:else if $checkoutStateStore.isComplete}
          <CheckoutThankYouPage {isNonPriced} showFeedbackForm={true} />
        {:else}
          <div
            class="center-item"
            class:background-color-stepped-navigation={$dealExperiments.displaySteppedNavigation}
            class:rounded-2xl={$dealExperiments.displaySteppedNavigation}
          >
            <InvestorCheckout
              {additionalDocuments}
              {dealId}
              {dealQuicksightUid}
              {investorEmail}
              {memberId}
              {offeringCircularUrl}
              {subscriptionAgreementUrl}
              {currentUserId}
            />
          </div>

          {#if displayIncentiveCard}
            <div
              class:right-item={!$dealExperiments.displaySteppedNavigation}
              data-testid="incentive-card"
            >
              <CheckoutIncentiveCard />
            </div>
          {/if}
          {#if $investor?.id && $dealFlags.enable_user_pilot && user_pilot_token}
            <Userpilot
              token={user_pilot_token}
              investorId={$investor.id}
              investorName={$investor.name}
              investorEmail={$investor.user.email}
              investorCreatedAt={$investor.created_at}
              investorCheckoutState={$investor.checkout_state}
            />
          {/if}
        {/if}
      </div>
    </div>
  </CatalystApp>
{/await}

<style>
  .checkout-wrapper {
    width: 100%;
    height: 100%;
    container-type: inline-size;

    & :global(form) {
      margin-block-end: 0;
    }
  }

  .background-color-stepped-navigation {
    background-color: var(
      --dm-bg-primary-color,
      var(--palettes-neutral-50, #f1f1f1)
    );
  }
  .grid-container {
    display: flex;
    flex-direction: column-reverse;
    width: 100%;
    height: 100%;
  }

  .center-item {
    width: 100%;
    grid-column: 2;
    overflow-x: clip;
  }

  .right-item {
    padding: 0rem 1rem 1rem 1rem;
    width: 100%;
  }

  @container (min-width: 768px) {
    .grid-container {
      display: grid;
      grid-template-columns: 0.2fr 1fr 1fr;
      justify-items: center;
    }

    .right-item {
      padding: 0rem 3rem 3rem 3rem;
    }

    .center-item {
      overflow-x: initial;
    }
  }

  @container (min-width: 1024px) {
    .grid-container {
      grid-template-columns: 1fr 1fr 1fr;
    }
  }
</style>
