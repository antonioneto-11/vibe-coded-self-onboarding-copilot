<script lang="ts">
  import {onMount, setContext} from 'svelte';

  import {
    paymentInfoStore,
    deEmphasizeCreditCardStore,
    currentPaymentMethodIdStore,
    PaymentMethodIds,
    wireCopyStore,
    paymentMethodKind,
  } from 'Store/ibex/checkouts/paymentInfoStore';
  import {investor, deal} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {dealExperiments} from 'Store/InvestorFlowStore';

  import type {
    PaymentMethods,
    PaymentInfo,
    PaymentMethodComponent,
  } from 'Store/ibex/checkouts/paymentInfoStore';

  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import HelpCircle from 'Components/Common/icons/HelpCircle.svelte';
  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import LegalLimitAlert from 'Components/ibex/checkouts/alerts/LegalLimitAlert.svelte';

  import CardPaymentComponent from 'Components/ibex/checkouts/sections/Payment/CardPayment/CardPaymentComponent.svelte';
  import AchV2PaymentComponent from 'Components/ibex/checkouts/sections/Payment/achV2/AchV2PaymentComponent.svelte';
  import AeropayAchTransferPaymentComponent from 'Components/ibex/checkouts/sections/Payment/Aeropay/AeropayAchTransferPaymentComponent.svelte';
  import AcssPaymentComponent from 'Components/ibex/checkouts/sections/Payment/Acss/AcssPaymentComponent.svelte';
  import ExpressWireComponent from 'Components/ibex/checkouts/sections/Payment/Wire/Express/ExpressWireComponent.svelte';
  import ManagedProfileWireComponent from 'Components/ibex/checkouts/sections/Payment/Wire/Express/ManagedProfileWireComponent.svelte';
  import ManualWireComponent from 'Components/ibex/checkouts/sections/Payment/Wire/New/ManualWireComponent.svelte';
  import ChequePaymentComponent from 'Components/ibex/checkouts/sections/Payment/Cheque/ChequePaymentComponent.svelte';
  import CryptocurrencyPaymentComponent from 'Components/ibex/checkouts/sections/Payment/Cryptocurrency/CryptocurrencyPaymentComponent.svelte';
  import SepaPaymentComponent from 'Components/ibex/checkouts/sections/Payment/Sepa/SepaPaymentComponent.svelte';
  import BacsPaymentComponent from 'Components/ibex/checkouts/sections/Payment/Bacs/BacsPaymentComponent.svelte';
  import StablecoinPaymentComponent from 'Components/ibex/checkouts/sections/Payment/Stablecoin/StablecoinComponent.svelte';
  import {checkoutStateStore} from 'Store/ibex/checkouts/checkoutStateStore';
  import {ThankYouPageKind} from 'Types/checkoutFlow/thankYouPage';
  import {alerts} from 'Store/globalStore';
  import {trackEvent} from 'Utility/Analytics/hightouch';

  const paymentMethodComponents: PaymentMethodComponent[] = [];

  let availablePaymentMethods: PaymentMethods = null;
  let loading: boolean = false;
  let paymentInfo: PaymentInfo = null;

  const loadPaymentInfo = async () => {
    loading = true;
    paymentInfo = await paymentInfoStore.getPaymentInfo();
    availablePaymentMethods = paymentInfo?.availablePaymentMethods;
    deEmphasizeCreditCardStore.set(paymentInfo?.deEmphasizeCreditCard);

    if (paymentInfo?.wireCopy) {
      wireCopyStore.set(paymentInfo.wireCopy);
    }

    const urlParams = new URLSearchParams(window.location.search);
    const redirectStatus = urlParams.get('redirect_status');
    switch (redirectStatus) {
      case 'succeeded':
        checkoutStateStore.set({
          isComplete: true,
          thankYouPageKind: ThankYouPageKind.PULL_PAYMENT_METHOD,
        });
        break;
      case 'failed':
        alerts.add('danger', 'Payment failed');
        break;
      default:
        break;
    }
    loading = false;
  };

  setContext<() => Promise<void>>('loadPaymentInfoCheckout', loadPaymentInfo);

  onMount(async () => {
    await loadPaymentInfo();

    if ($deEmphasizeCreditCardStore) {
      currentPaymentMethodIdStore.set(PaymentMethodIds.ACH_TRANSFER_V2);
    }
  });

  const handleSectionOpened = (paymentMethodId: PaymentMethodIds) => {
    currentPaymentMethodIdStore.set(paymentMethodId);
    paymentMethodComponents.map(paymentMethodComponent => {
      paymentMethodComponent.onClosed();
    });

    trackEvent('investor.payment_method_viewed', {
      investor_id: $investor.id,
      deal_id: $deal.id,
      company_id: $deal.company?.id,
      payment_method: paymentMethodKind[paymentMethodId] ?? paymentMethodId,
      state: $investor.state,
      checkout_state: $investor.checkout_state,
    });
  };

  $: displaySteppedNavigation = $dealExperiments.displaySteppedNavigation;

  // TODO: Refactor payment methods rendering to use a more declarative approach:
  // Example structure (this should be in Utility/ibex/checkouts/paymentMethods.ts)
  // const deEmphasizeOrder = deEmphasizeCreditCardStore ? [ 1, 2, 3,.. ] : [ 3, 2 ,1,.. ]
  // const paymentMethods = [
  //   {
  //     id: 'achTransferV2',
  //     component: AchV2PaymentComponent,
  //     props: { subscriptionId: $investor.subscription_id },
  //     order: 1
  //   },
  //   // ... other methods
  // ];
  // const paymentMethods = () => {
  //   return paymentMethods.map(method => {
  //     return {
  //       ...method,
  //       order: deEmphasizeOrder.indexOf(method.id),
  //     };
  //   });
  // };
</script>

{#if loading}
  <LoadingSpinner />
{:else if $investor.funds_pending}
  <p class="funds-pending-message" data-testid="funds-pending-message">
    Funding for this investment has already been submitted and is pending
  </p>
{:else}
  <div class="d-flex flex-column" data-testId="payment-container">
    <div class="alerts-container">
      <LegalLimitAlert />
    </div>
    <div
      class="information-section section"
      class:mt-0={displaySteppedNavigation}
    >
      <div class="information-row">
        <span>Subtotal</span>
        <span class="information-value">
          {`${paymentInfo?.outstandingInvestment} ${paymentInfo?.currency}`}
        </span>
      </div>
      <div class="information-row">
        <div>
          <span> {`${paymentInfo?.companyName}'s Fees`} </span>
          {#if paymentInfo?.messageToClient}
            <Tooltip tooltipText={paymentInfo?.messageToClient}>
              <HelpCircle />
            </Tooltip>
          {/if}
        </div>
        <span class="information-value">
          {`${paymentInfo?.ancillaryFee} ${paymentInfo?.currency}`}
        </span>
      </div>
      <div class="information-row">
        <span>Total</span>
        <span class="information-value">
          {`${paymentInfo?.balance} ${paymentInfo?.currency}`}
        </span>
      </div>
    </div>

    <div class="section mb-4" class:!mb-0={displaySteppedNavigation}>
      <!--
      // TODO: instead of list one by one, we should have a list of payment methods:
        {#each Object.entries(paymentMethods()) as [method, config]}
          {#if availablePaymentMethods?.[method]}
            <svelte:component this={config.component} {...config.props} />
          {/if}
        {/each}
      -->
      {#if $deEmphasizeCreditCardStore}
        {#if availablePaymentMethods?.achTransferV2}
          <AchV2PaymentComponent
            subscriptionId={$investor.subscription_id}
            bind:this={paymentMethodComponents[0]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.ACH_TRANSFER_V2)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.ACH_TRANSFER_V2}
          />
        {/if}
        {#if availablePaymentMethods?.acssTransfer}
          <AcssPaymentComponent
            bind:this={paymentMethodComponents[1]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.ACSS_TRANSFER)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.ACSS_TRANSFER}
          />
        {/if}
        {#if availablePaymentMethods?.managedProfileWire}
          <div class="px-3 pb-2">
            <ManagedProfileWireComponent />
          </div>
        {/if}
        {#if availablePaymentMethods?.stripeWire}
          <ExpressWireComponent
            bind:this={paymentMethodComponents[3]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.STRIPE_WIRE)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.STRIPE_WIRE}
          />
        {/if}
        {#if availablePaymentMethods?.wireNew}
          <ManualWireComponent
            bind:this={paymentMethodComponents[4]}
            on:activated={() => handleSectionOpened(PaymentMethodIds.WIRE_NEW)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.WIRE_NEW}
          />
        {/if}
        {#if availablePaymentMethods?.cheque}
          <ChequePaymentComponent
            bind:this={paymentMethodComponents[5]}
            on:activated={() => handleSectionOpened(PaymentMethodIds.CHEQUE)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.CHEQUE}
          />
        {/if}
        {#if availablePaymentMethods?.aeropayAchTransfer}
          <AeropayAchTransferPaymentComponent
            bind:this={paymentMethodComponents[6]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.AEROPAY_ACH_TRANSFER)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.AEROPAY_ACH_TRANSFER}
          />
        {/if}
        {#if availablePaymentMethods?.cryptocurrency}
          <CryptocurrencyPaymentComponent
            bind:this={paymentMethodComponents[7]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.CRYPTO_CURRENCY)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.CRYPTO_CURRENCY}
          />
        {/if}
        {#if availablePaymentMethods?.sepaTransfer}
          <SepaPaymentComponent
            bind:this={paymentMethodComponents[8]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.SEPA_TRANSFER)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.SEPA_TRANSFER}
            address={paymentInfo?.address}
          />
        {/if}
        {#if availablePaymentMethods?.bacsTransfer}
          <BacsPaymentComponent
            bind:this={paymentMethodComponents[9]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.BACS_TRANSFER)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.BACS_TRANSFER}
            address={paymentInfo?.address}
          />
        {/if}
        {#if availablePaymentMethods?.mobileWallet}
          <CardPaymentComponent
            conjugateVisitorAction={paymentInfo?.conjugateVisitorAction}
            address={paymentInfo?.address}
            bind:this={paymentMethodComponents[2]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.MOBILE_WALLET)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.MOBILE_WALLET}
          />
        {/if}
        {#if availablePaymentMethods?.crypto}
          <StablecoinPaymentComponent
            conjugateVisitorAction={paymentInfo?.conjugateVisitorAction}
            address={paymentInfo?.address}
            bind:this={paymentMethodComponents[10]}
            on:activated={() => handleSectionOpened(PaymentMethodIds.CRYPTO)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.CRYPTO}
          />
        {/if}
      {:else}
        {#if availablePaymentMethods?.achTransferV2}
          <AchV2PaymentComponent
            subscriptionId={$investor.subscription_id}
            bind:this={paymentMethodComponents[0]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.ACH_TRANSFER_V2)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.ACH_TRANSFER_V2}
          />
        {/if}
        {#if availablePaymentMethods?.acssTransfer}
          <AcssPaymentComponent
            bind:this={paymentMethodComponents[1]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.ACSS_TRANSFER)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.ACSS_TRANSFER}
          />
        {/if}
        {#if availablePaymentMethods?.mobileWallet}
          <CardPaymentComponent
            conjugateVisitorAction={paymentInfo?.conjugateVisitorAction}
            address={paymentInfo?.address}
            bind:this={paymentMethodComponents[2]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.MOBILE_WALLET)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.MOBILE_WALLET}
          />
        {/if}
        {#if availablePaymentMethods?.crypto}
          <StablecoinPaymentComponent
            conjugateVisitorAction={paymentInfo?.conjugateVisitorAction}
            address={paymentInfo?.address}
            bind:this={paymentMethodComponents[10]}
            on:activated={() => handleSectionOpened(PaymentMethodIds.CRYPTO)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.CRYPTO}
          />
        {/if}
        {#if availablePaymentMethods?.managedProfileWire}
          <div class="px-3 pb-2">
            <ManagedProfileWireComponent />
          </div>
        {/if}
        {#if availablePaymentMethods?.stripeWire}
          <ExpressWireComponent
            bind:this={paymentMethodComponents[3]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.STRIPE_WIRE)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.STRIPE_WIRE}
          />
        {/if}
        {#if availablePaymentMethods?.wireNew}
          <ManualWireComponent
            bind:this={paymentMethodComponents[4]}
            on:activated={() => handleSectionOpened(PaymentMethodIds.WIRE_NEW)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.WIRE_NEW}
          />
        {/if}
        {#if availablePaymentMethods?.cheque}
          <ChequePaymentComponent
            bind:this={paymentMethodComponents[5]}
            on:activated={() => handleSectionOpened(PaymentMethodIds.CHEQUE)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.CHEQUE}
          />
        {/if}
        {#if availablePaymentMethods?.aeropayAchTransfer}
          <AeropayAchTransferPaymentComponent
            bind:this={paymentMethodComponents[6]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.AEROPAY_ACH_TRANSFER)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.AEROPAY_ACH_TRANSFER}
          />
        {/if}
        {#if availablePaymentMethods?.cryptocurrency}
          <CryptocurrencyPaymentComponent
            bind:this={paymentMethodComponents[7]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.CRYPTO_CURRENCY)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.CRYPTO_CURRENCY}
          />
        {/if}
        {#if availablePaymentMethods?.sepaTransfer}
          <SepaPaymentComponent
            bind:this={paymentMethodComponents[8]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.SEPA_TRANSFER)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.SEPA_TRANSFER}
            address={paymentInfo?.address}
          />
        {/if}
        {#if availablePaymentMethods?.bacsTransfer}
          <BacsPaymentComponent
            bind:this={paymentMethodComponents[9]}
            on:activated={() =>
              handleSectionOpened(PaymentMethodIds.BACS_TRANSFER)}
            isSectionOpen={$currentPaymentMethodIdStore ===
              PaymentMethodIds.BACS_TRANSFER}
            address={paymentInfo?.address}
          />
        {/if}
      {/if}
    </div>
  </div>
{/if}

<style lang="postcss">
  .section {
    margin-top: 1rem;
    border: solid 1px
      var(--dm-input-border-color, var(--palettes-neutral-150, #eaecf0));
    border-radius: 4px;
  }

  .information-section {
    color: var(--dm-text-secondary-color, var(--palettes-neutral-575, #667085));
    background-color: var(
      --dm-bg-primary-color,
      var(--palettes-neutral-25, #fcfcfd)
    );
    padding: 1rem;
    display: flex;
    flex-direction: column;
    row-gap: 1rem;
  }

  .information-row {
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    font-weight: 500;
  }

  .information-value {
    font-weight: 600;
  }

  :global(.bank-icon) {
    & :global(svg) {
      height: 1rem;
      width: auto;
    }

    & :global(path) {
      stroke-width: 1;
    }
  }

  .alerts-container {
    margin-top: 1rem;

    &:empty {
      display: none;
    }
  }

  .funds-pending-message {
    color: var(--dm-text-secondary-color, var(--palettes-neutral-575, #667085));
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.25rem;
    margin-top: 1rem;
  }
</style>
