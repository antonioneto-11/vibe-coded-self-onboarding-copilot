<script lang="ts">
  import {ThankYouPageKind} from 'Types/checkoutFlow/thankYouPage';

  import {getContext} from 'svelte';
  import {alerts} from 'Store/globalStore';
  import {paymentInfoStore} from 'Store/ibex/checkouts/paymentInfoStore';
  import {
    completePaymentStage,
    deal,
    investor,
  } from 'Store/ibex/checkouts/investorCheckoutStore';
  import {checkoutStateStore} from 'Store/ibex/checkouts/checkoutStateStore';
  import {acssBankAccountsStore} from 'Store/stripe/BankAccountsStore';

  import {submitMandate} from 'Utility/ibex/stripe/bankAccount/acss';

  import PayButton from 'Components/ibex/checkouts/sections/Payment/PayButton.svelte';
  import waitForAml from 'Utility/checkoutFlow/documentUpload/waitForAml';
  import {PaymentMethodKind} from 'Types/payments/paymentMethod';

  let isLoading: boolean = false;

  const onFinish: Function = getContext<Function>('onFinishCheckout');

  const createPaymentIntent = async () => {
    isLoading = true;

    try {
      let mandateId = await paymentInfoStore.getMandateId(
        selectedBankAccountId
      );

      if (!mandateId) {
        mandateId = await submitMandate(
          $deal.id,
          $investor.id,
          $investor.subscription_id,
          selectedBankAccountId
        );
      }

      await paymentInfoStore.processAcssPayment(
        selectedBankAccountId,
        mandateId
      );

      await completePaymentStage(PaymentMethodKind.ACSS);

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

  $: selectedBankAccountId = $acssBankAccountsStore.find(
    account => account.selected
  )?.id;
</script>

<PayButton
  buttonName="Pay & Submit"
  disabled={!selectedBankAccountId || isLoading}
  handlePayment={createPaymentIntent}
  {isLoading}
/>
