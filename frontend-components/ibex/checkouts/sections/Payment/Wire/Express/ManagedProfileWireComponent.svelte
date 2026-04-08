<script lang="ts">
  import {ThankYouPageKind} from 'Types/checkoutFlow/thankYouPage';

  import {checkoutStateStore} from 'Store/ibex/checkouts/checkoutStateStore';
  import {completePaymentStage} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {paymentInfoStore} from 'Store/ibex/checkouts/paymentInfoStore';

  import PayButton from 'Components/ibex/checkouts/sections/Payment/PayButton.svelte';
  import SwitchProfileModal from 'Components/ibex/checkouts/common/SwitchProfileModal.svelte';
  import {EntityTypes} from 'Store/investorProfile/profilesStore';
  import {getContext} from 'svelte';
  import {PaymentMethodKind} from 'Types/payments/paymentMethod';

  let isOpen: boolean = false;

  const loadPaymentInfo = getContext<() => Promise<void>>(
    'loadPaymentInfoCheckout'
  );

  const handleOpenModal = (): void => {
    isOpen = true;
  };

  const handlePayment = async () => {
    try {
      await paymentInfoStore.processIraPayment();
      await completePaymentStage(PaymentMethodKind.WIRE);

      checkoutStateStore.set({
        isComplete: true,
        thankYouPageKind: ThankYouPageKind.MANAGED_PROFILE,
      });
    } catch (error) {
      console.error(error);
    }
  };
</script>

<div data-testid="managed-profile-wire-payment-method">
  <PayButton {handlePayment} buttonName="Begin payment process" />

  <button
    data-testid="different-method-button"
    class="mt-2 mx-0 p-0 btn btn-link different-method-button"
    on:click={handleOpenModal}
  >
    Pay using Bank Transfer / Card Payment / Wire Transfer
  </button>
</div>

<SwitchProfileModal
  bind:isOpen
  onSubmit={loadPaymentInfo}
  switchOptions={{from: EntityTypes.MANAGED, to: EntityTypes.INDIVIDUAL}}
/>

<style lang="postcss">
  .different-method-button {
    color: #257a73;
    font-size: 0.875rem;
    cursor: pointer;
  }
</style>
