<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import Bank from 'Components/Common/icons/Bank.svelte';
  import PaymentMethod from 'Components/ibex/checkouts/sections/Payment/PaymentMethod.svelte';
  import ConnectBankAccount from 'Components/ibex/checkouts/sections/Payment/Acss/ConnectBankAccount.svelte';
  import SavedBankAccount from 'Components/ibex/checkouts/sections/Payment/Acss/SavedBankAccount.svelte';
  import SelectAndPay from 'Components/ibex/checkouts/sections/Payment/Acss/SelectAndPay.svelte';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import type {PaymentMethodComponent} from 'Store/ibex/checkouts/paymentInfoStore';

  const dispatch = createEventDispatcher();
  export let isSectionOpen: boolean = false;
  let paymentMethod: PaymentMethodComponent;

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
  title="Bank-to-Bank Transfer (Canada)"
  id="bank-to-bank-canada"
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
  <SlideWrapper>
    <div class="acss-payment-section" data-testid="acss-payment-form">
      <SavedBankAccount />
      <div>
        <ConnectBankAccount />
        <SelectAndPay />
      </div>
    </div>
  </SlideWrapper>
{/if}

<style>
  .acss-payment-section {
    padding: 1.4rem;
    text-align: left;
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.5rem;
    border-bottom: solid 0.1rem #eaecf0;
  }
</style>
