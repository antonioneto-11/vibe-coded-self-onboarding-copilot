<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import Crypto from 'Components/Common/icons/brands/Crypto.svelte';
  import PaymentMethod from 'Components/ibex/checkouts/sections/Payment/PaymentMethod.svelte';
  import PaymentElement from 'Components/ibex/checkouts/sections/Payment/PaymentElement.svelte';
  import InternationalPaymentsNote from 'Components/ibex/checkouts/sections/Payment/CardPayment/InternationalPaymentsNote.svelte';
  import type {
    PaymentMethodComponent,
    BillingAddress,
  } from 'Store/ibex/checkouts/paymentInfoStore';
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

<div
  class="stablecoin-payment-container"
  data-testid="stablecoin-payment-component"
>
  <PaymentMethod
    title="Stablecoin (USDC)"
    id="stablecoin-payment"
    bind:this={paymentMethod}
    on:activated={onOpened}
    bind:isSectionOpen
  >
    <div slot="icons" class="stablecoin-payment-icons-container">
      <Crypto />
    </div>
  </PaymentMethod>

  {#if isSectionOpen}
    <PaymentElement paymentMethodType={PaymentMethodKind.CRYPTO} {address}>
      <div slot="note">
        <InternationalPaymentsNote {conjugateVisitorAction} />
      </div>
    </PaymentElement>
  {/if}
</div>
