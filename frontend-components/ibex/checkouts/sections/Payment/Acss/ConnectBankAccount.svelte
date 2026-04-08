<script lang="ts">
  import {alerts} from 'Store/globalStore';
  import {deal, investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {acssBankAccountsStore} from 'Store/stripe/BankAccountsStore';
  import {userEmail} from 'Store/investorProfile/userEmailStore';
  import {showMicrodepositsVerificationNotice} from 'Utility/ibex/stripe/bankAccount';
  import ConnectAccountButton from 'Components/ibex/checkouts/sections/Payment/ConnectAccountButton.svelte';
  import {
    prepare,
    confirmSetupIntent,
    sendEmailConfirmation,
  } from 'Utility/ibex/stripe/bankAccount/acss';
  import type {
    PreparationResult,
    ConfirmationResult,
  } from 'Utility/ibex/stripe/bankAccount/acss';

  let isLoading = false;

  const sendMandateConfirmation = async (paymentMethodId: string) => {
    const mandateEmailConfirmationResult = await sendEmailConfirmation(
      $deal.id,
      $investor.id,
      {
        payment_method_id: paymentMethodId,
      }
    );

    return mandateEmailConfirmationResult.data.message;
  };

  const onSubmit = async () => {
    isLoading = true;

    try {
      const preparationResult: PreparationResult = await prepare(
        $investor.subscription_id
      );

      const confirmationResult: ConfirmationResult =
        await confirmSetupIntent(preparationResult);

      const isConfirmationSucceeded = confirmationResult.status === 'succeeded';
      const isMicrodepositsVerification =
        confirmationResult.next_action?.type === 'verify_with_microdeposits';

      if (isConfirmationSucceeded || isMicrodepositsVerification) {
        if (isConfirmationSucceeded)
          acssBankAccountsStore.addForSetupIntent(confirmationResult);

        const mandateConfirmationMessage = await sendMandateConfirmation(
          confirmationResult.payment_method.id
        );

        if (isMicrodepositsVerification)
          showMicrodepositsVerificationNotice($userEmail);

        alerts.add('success', mandateConfirmationMessage, true, true);
      } else {
        alerts.add(
          'danger',
          'Something went wrong. Please try again later.',
          true,
          true
        );
      }
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    } finally {
      isLoading = false;
    }
  };
</script>

<div class="mt-3">
  <ConnectAccountButton {isLoading} onClick={onSubmit} />
</div>
