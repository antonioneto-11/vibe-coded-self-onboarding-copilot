<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import Coins from 'Components/Common/icons/Coins.svelte';
  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import PaymentMethod from 'Components/ibex/checkouts/sections/Payment/PaymentMethod.svelte';
  import Information from 'Components/ibex/checkouts/sections/Payment/Wire/Information.svelte';
  import EmailInstructions from 'Components/ibex/checkouts/sections/Payment/Wire/EmailInstructions.svelte';
  import type {PaymentMethodComponent} from 'Store/ibex/checkouts/paymentInfoStore';
  import {StripeWire} from 'Types/payments/paymentMethod';
  import {wireCopyStore} from 'Store/ibex/checkouts/paymentInfoStore';
  import {dealFlags} from 'Store/ibex/checkouts/investorCheckoutStore';

  export let isSectionOpen: boolean = false;

  const dispatch = createEventDispatcher();

  $: title =
    $wireCopyStore === 'wire_transfer' ? 'Wire Transfer' : 'Express Wire';
  $: additionalText =
    $wireCopyStore === 'express_wire_with_timing' ? '3-5 business days' : '';

  const message =
    'Please submit a wire transfer through your bank using the information below. These instructions are specific to this transaction. Please do not reuse them.';

  let paymentMethod: PaymentMethodComponent;
  const isLoading: boolean = false;

  export const onClosed = () => {
    isSectionOpen = false;
    paymentMethod.onClosed();
  };

  const onOpened = () => {
    dispatch('activated');
    isSectionOpen = true;
  };
</script>

<div data-testid="express-wire-component">
  <PaymentMethod
    {title}
    id="express-wire"
    {additionalText}
    bind:this={paymentMethod}
    on:activated={onOpened}
    bind:isSectionOpen
  >
    <Coins slot="icons" />
  </PaymentMethod>

  {#if isSectionOpen}
    <SlideWrapper>
      <div class="express-wire-section" data-testid="express-wire-instructions">
        {#if $dealFlags?.investor_conversion_update_wire_ui}
          <EmailInstructions id="express-wire" paymentMethod={StripeWire} />
        {:else}
          <p>{message}</p>
          {#if isLoading}
            <LoadingSpinner />
          {:else}
            <Information paymentMethod={StripeWire} />
          {/if}
        {/if}
      </div>
    </SlideWrapper>
  {/if}
</div>

<style>
  .express-wire-section {
    padding: 1rem;
    text-align: left;
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.5rem;
    border-bottom: solid 0.1rem #eaecf0;
  }
</style>
