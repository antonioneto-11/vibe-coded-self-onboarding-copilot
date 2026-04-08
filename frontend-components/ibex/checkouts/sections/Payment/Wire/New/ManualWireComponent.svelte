<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import Coins from 'Components/Common/icons/Coins.svelte';
  import EmailInstructions from 'Components/ibex/checkouts/sections/Payment/Wire/EmailInstructions.svelte';
  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import PaymentMethod from 'Components/ibex/checkouts/sections/Payment/PaymentMethod.svelte';
  import Information from 'Components/ibex/checkouts/sections/Payment/Wire/Information.svelte';
  import type {PaymentMethodComponent} from 'Store/ibex/checkouts/paymentInfoStore';
  import {OfflineWire} from 'Types/payments/paymentMethod';
  import {dealFlags} from 'Store/ibex/checkouts/investorCheckoutStore';

  export let isSectionOpen: boolean = false;

  const dispatch = createEventDispatcher();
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

<div data-testid="wire-new-component">
  <PaymentMethod
    title="Wire"
    id="wire-new"
    bind:this={paymentMethod}
    on:activated={onOpened}
    bind:isSectionOpen
  >
    <Coins slot="icons" />
  </PaymentMethod>

  {#if isSectionOpen}
    <SlideWrapper>
      <div class="wire-new-section" data-testid="wire-new-instructions">
        {#if $dealFlags?.investor_conversion_update_wire_ui}
          <EmailInstructions id="wire-new" paymentMethod={OfflineWire} />
        {:else}
          <p>{message}</p>
          {#if isLoading}
            <LoadingSpinner />
          {:else}
            <Information paymentMethod={OfflineWire} />
          {/if}
        {/if}
      </div>
    </SlideWrapper>
  {/if}
</div>

<style>
  .wire-new-section {
    padding: 1rem;
    text-align: left;
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.5rem;
    border-bottom: solid 0.1rem #eaecf0;
  }
</style>
