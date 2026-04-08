<script lang="ts">
  import {createEventDispatcher} from 'svelte';

  import type {PaymentMethodComponent} from 'Store/ibex/checkouts/paymentInfoStore';

  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';

  import Bank from 'Components/Common/icons/Bank.svelte';
  import SavedBankAccount from 'Components/ibex/checkouts/sections/Payment/Aeropay/SavedBankAccount.svelte';
  import PaymentMethod from 'Components/ibex/checkouts/sections/Payment/PaymentMethod.svelte';
  import ConnectBankAccount from 'Components/ibex/checkouts/sections/Payment/Aeropay/ConnectBankAccount.svelte';

  export let isSectionOpen: boolean = false;

  const dispatch = createEventDispatcher();
  const additionalText = '3-5 business days';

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

<svelte:head>
  <script src="https://cdn.yodlee.com/fastlink/v4/initialize.js"></script>
</svelte:head>

<div data-testid="aeropay-ach-transfer-payment-component">
  <PaymentMethod
    title="Bank-to-Bank Transfer (US)"
    id="aeropay-ach-tranfer"
    {additionalText}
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
      <div
        class="aeropay-ach-transfer-payment-section"
        data-testid="aeropay-ach-transfer-payment-information"
      >
        <SavedBankAccount />
        <ConnectBankAccount />
      </div>
    </SlideWrapper>
  {/if}
</div>

<style>
  .aeropay-ach-transfer-payment-section {
    padding: 1rem;
    text-align: left;
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.5rem;
    border-bottom: solid 0.1rem #eaecf0;
  }
</style>
