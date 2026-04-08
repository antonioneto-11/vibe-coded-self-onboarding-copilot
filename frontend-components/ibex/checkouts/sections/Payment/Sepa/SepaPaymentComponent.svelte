<script lang="ts">
  import {createEventDispatcher} from 'svelte';

  import type {
    PaymentMethodComponent,
    BillingAddress,
  } from 'Store/ibex/checkouts/paymentInfoStore';

  import Bank from 'Components/Common/icons/Bank.svelte';

  import PaymentMethod from 'Components/ibex/checkouts/sections/Payment/PaymentMethod.svelte';
  import PaymentElement from 'Components/ibex/checkouts/sections/Payment/PaymentElement.svelte';

  import {PaymentMethodKind} from 'Types/payments/paymentMethod';

  export let isSectionOpen: boolean = false;

  const dispatch = createEventDispatcher();
  let paymentMethod: PaymentMethodComponent;

  export let address: BillingAddress;

  export const onClosed = () => {
    isSectionOpen = false;
    paymentMethod.onClosed();
  };

  const onOpened = () => {
    dispatch('activated');
    isSectionOpen = true;
  };
</script>

<PaymentMethod
  title="Direct Debit (SEPA)"
  id="bank-to-bank-sepa"
  additionalText="5-7 business days"
  bind:this={paymentMethod}
  on:activated={onOpened}
  bind:isSectionOpen
>
  <div slot="icons" class="bank-icon">
    <Bank />
  </div>
</PaymentMethod>

{#if isSectionOpen}
  <PaymentElement paymentMethodType={PaymentMethodKind.SEPA} {address} />
{/if}
