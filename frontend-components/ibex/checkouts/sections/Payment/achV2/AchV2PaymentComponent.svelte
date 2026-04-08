<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import Bank from 'Components/Common/icons/Bank.svelte';
  import PaymentMethod from 'Components/ibex/checkouts/sections/Payment/PaymentMethod.svelte';
  import ConnectBankAccount from 'Components/ibex/checkouts/sections/Payment/achV2/ConnectBankAccount.svelte';
  import SavedBankAccount from 'Components/ibex/checkouts/sections/Payment/achV2/SavedBankAccount.svelte';
  import SelectAndPay from 'Components/ibex/checkouts/sections/Payment/achV2/SelectAndPay.svelte';
  import type {PaymentMethodComponent} from 'Store/ibex/checkouts/paymentInfoStore';
  import {deEmphasizeCreditCardStore} from 'Store/ibex/checkouts/paymentInfoStore';

  export let subscriptionId: number;

  const dispatch = createEventDispatcher();
  const additionalText = $deEmphasizeCreditCardStore
    ? 'Recommended'
    : '3-5 business days';
  const title = $deEmphasizeCreditCardStore
    ? 'US Bank Account'
    : 'Bank-to-Bank Transfer (US)';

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

<div class="ach-v2-payment-container" data-testid="ach-v2-payment-component">
  <PaymentMethod
    {title}
    id="bank-to-bank-us"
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
      <div class="ach-v2-payment-section" data-testid="ach-v2-payment-intent">
        <div class="saved-account-container">
          <SavedBankAccount />
        </div>

        <div>
          <ConnectBankAccount {subscriptionId} />
          <SelectAndPay />
        </div>
      </div>
    </SlideWrapper>
  {/if}
</div>

<style>
  .ach-v2-payment-section {
    padding: 1rem;
    text-align: left;
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.5rem;
    border-bottom: solid 0.1rem #eaecf0;
  }
</style>
