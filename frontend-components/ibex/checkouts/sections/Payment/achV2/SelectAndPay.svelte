<script lang="ts">
  import {ThankYouPageKind} from 'Types/checkoutFlow/thankYouPage';
  import {getContext} from 'svelte';

  import {alerts} from 'Store/globalStore';
  import {paymentInfoStore} from 'Store/ibex/checkouts/paymentInfoStore';
  import {achV2BankAccountsStore} from 'Store/stripe/BankAccountsStore';
  import {checkoutStateStore} from 'Store/ibex/checkouts/checkoutStateStore';
  import {completePaymentStage} from 'Store/ibex/checkouts/investorCheckoutStore';

  import PayButton from 'Components/ibex/checkouts/sections/Payment/PayButton.svelte';
  import waitForAml from 'Utility/checkoutFlow/documentUpload/waitForAml';
  import {PaymentMethodKind} from 'Types/payments/paymentMethod';

  let isLoading: boolean = false;

  const onFinish: Function = getContext<Function>('onFinishCheckout');

  const createPaymentIntent = async () => {
    isLoading = true;

    try {
      await paymentInfoStore.processAchV2Payment(selectedBankAccountId);

      await completePaymentStage(PaymentMethodKind.ACH);

      if (onFinish && (await waitForAml())) {
        onFinish();
      } else {
        checkoutStateStore.set({
          isComplete: true,
          thankYouPageKind: ThankYouPageKind.PULL_PAYMENT_METHOD,
        });
      }
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    } finally {
      isLoading = false;
    }
  };

  $: selectedBankAccountId = $achV2BankAccountsStore.find(
    account => account.selected
  )?.id;
</script>

<PayButton
  buttonName="Pay & Submit"
  disabled={!selectedBankAccountId || isLoading}
  handlePayment={createPaymentIntent}
  {isLoading}
/>
