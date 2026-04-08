<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import ApplePay from 'Components/Common/icons/brands/ApplePay.svelte';
  import GooglePay from 'Components/Common/icons/brands/GooglePay.svelte';
  import Mastercard from 'Components/Common/icons/brands/Mastercard.svelte';
  import Visa from 'Components/Common/icons/brands/Visa.svelte';
  import PaymentMethod from 'Components/ibex/checkouts/sections/Payment/PaymentMethod.svelte';
  import PaymentElement from 'Components/ibex/checkouts/sections/Payment/PaymentElement.svelte';
  import InternationalPaymentsNote from 'Components/ibex/checkouts/sections/Payment/CardPayment/InternationalPaymentsNote.svelte';
  import type {
    PaymentMethodComponent,
    BillingAddress,
  } from 'Store/ibex/checkouts/paymentInfoStore';
  import {deEmphasizeCreditCardStore} from 'Store/ibex/checkouts/paymentInfoStore';
  import Card from 'Components/Common/icons/Card.svelte';
  import {PaymentMethodKind} from 'Types/payments/paymentMethod';

  export let conjugateVisitorAction: string;
  export let address: BillingAddress;
  export let isSectionOpen: boolean = false;

  let paymentMethod: PaymentMethodComponent;

  const dispatch = createEventDispatcher();

  export const onClosed = () => {
    isSectionOpen = false;
    paymentMethod.onClosed();
  };

  const onOpened = () => {
    dispatch('activated');
    isSectionOpen = true;
  };
</script>

<div class="card-payment-container" data-testid="card-payment-component">
  <PaymentMethod
    title="Card Payment"
    id="card-payment"
    bind:this={paymentMethod}
    on:activated={onOpened}
    bind:isSectionOpen
  >
    <div slot="icons" class="card-payment-icons-container">
      {#if $deEmphasizeCreditCardStore}
        <Card />
      {:else}
        <div class="card-payment-apple">
          <ApplePay />
        </div>
        <div class="card-payment-google">
          <GooglePay />
        </div>
        <div class="card-payment-icon mr-1">
          <Mastercard />
        </div>
        <div class="card-payment-icon ml-1">
          <Visa />
        </div>
      {/if}
    </div>
  </PaymentMethod>

  {#if isSectionOpen}
    <PaymentElement paymentMethodType={PaymentMethodKind.CARD} {address}>
      <div slot="note">
        <InternationalPaymentsNote {conjugateVisitorAction} />
      </div>
    </PaymentElement>
  {/if}
</div>

<style>
  .card-payment-icons-container {
    display: flex;
    flex-direction: row;
    align-items: center;
  }

  .card-payment-apple {
    & :global(svg) {
      height: 1.2rem;
      width: auto;
    }
  }

  .card-payment-google {
    display: flex;
    align-items: center;
    height: 1rem;

    & :global(svg) {
      height: 2.25rem;
      width: auto;
    }
  }

  .card-payment-icon {
    & :global(svg) {
      height: 1.2rem;
      width: auto;
    }
  }
</style>
