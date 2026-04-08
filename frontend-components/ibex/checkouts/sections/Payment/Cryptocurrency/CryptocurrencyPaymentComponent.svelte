<script lang="ts">
  import {createEventDispatcher} from 'svelte';

  import type {PaymentMethodComponent} from 'Store/ibex/checkouts/paymentInfoStore';
  import {
    completePaymentStage,
    deal,
    investor,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {paymentInfoStore} from 'Store/ibex/checkouts/paymentInfoStore';

  import Coins from 'Components/Common/icons/Coins.svelte';
  import PaymentMethod from 'Components/ibex/checkouts/sections/Payment/PaymentMethod.svelte';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import Information from 'Components/ibex/checkouts/sections/Payment/Cryptocurrency/Information.svelte';
  import PayButton from 'Components/ibex/checkouts/sections/Payment/PayButton.svelte';
  import {PaymentMethodKind} from 'Types/payments/paymentMethod';

  export let isSectionOpen: boolean = false;

  const dispatch = createEventDispatcher();

  let paymentMethod: PaymentMethodComponent;
  let isLoading: boolean = false;

  export const onClosed = () => {
    isSectionOpen = false;
    paymentMethod.onClosed();
  };

  const onOpened = () => {
    dispatch('activated');
    isSectionOpen = true;
  };

  const onSubmit = async () => {
    await completePaymentStage(PaymentMethodKind.CRYPTO);

    window.location.assign($paymentInfoStore.nextPageUrl);
  };
</script>

<div data-testid="cryptocurrency-component">
  <PaymentMethod
    id="cryptocurrency"
    title="Cryptocurrency"
    bind:this={paymentMethod}
    on:activated={onOpened}
    bind:isSectionOpen
  >
    <Coins slot="icons" />
  </PaymentMethod>

  {#if isSectionOpen}
    <SlideWrapper>
      <div
        class="payment-method-content"
        data-testid="cryptocurrency-instructions"
      >
        <p>Please send funds according to the following instructions:</p>
        <Information
          dealId={$deal.id}
          investorId={$investor.id}
          balance={$paymentInfoStore.balance}
          currency={$paymentInfoStore.currency}
          bind:isLoading
        />

        <PayButton buttonName="Continue & Submit" handlePayment={onSubmit} />
      </div>
    </SlideWrapper>
  {/if}
</div>

<style>
  .payment-method-content {
    padding: 1rem;
    text-align: left;
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.5rem;
    border-bottom: solid 0.1rem #eaecf0;
  }
</style>
