<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import CheckPayment from 'Components/Common/icons/CheckPayment.svelte';
  import LoadingSpinner from 'Ui/LoadingSpinner.svelte';
  import PaymentMethod from 'Components/ibex/checkouts/sections/Payment/PaymentMethod.svelte';
  import type {PaymentMethodComponent} from 'Store/ibex/checkouts/paymentInfoStore';
  import {Cheque} from 'Types/payments/paymentMethod';
  import Information from 'Components/ibex/checkouts/sections/Payment/Cheque/Information.svelte';

  export let isSectionOpen: boolean = false;

  const dispatch = createEventDispatcher();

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

<div data-testid="cheque-component">
  <PaymentMethod
    title="Check"
    id="cheque"
    bind:this={paymentMethod}
    on:activated={onOpened}
    bind:isSectionOpen
  >
    <CheckPayment slot="icons" />
  </PaymentMethod>

  {#if isSectionOpen}
    <SlideWrapper>
      <div class="cheque-section" data-testid="cheque-instructions">
        {#if isLoading}
          <LoadingSpinner />
        {:else}
          <Information paymentMethod={Cheque} />
        {/if}
      </div>
    </SlideWrapper>
  {/if}
</div>

<style>
  .cheque-section {
    padding: 1rem;
    text-align: left;
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.5rem;
    border-bottom: solid 0.1rem #eaecf0;
  }
</style>
