<script lang="ts">
  import {alerts} from 'Store/globalStore';
  import {achV2BankAccountsStore} from 'Store/stripe/BankAccountsStore';
  import {userEmail} from 'Store/investorProfile/userEmailStore';
  import AchMandateModal from 'Components/ibex/checkouts/sections/Payment/achV2/AchMandateModal.svelte';
  import ConnectAccountButton from 'Components/ibex/checkouts/sections/Payment/ConnectAccountButton.svelte';
  import {showMicrodepositsVerificationNotice} from 'Utility/ibex/stripe/bankAccount';
  import {
    prepare,
    collectAccountDetails,
    confirmSetupIntent,
  } from 'Utility/ibex/stripe/bankAccount/achV2';
  import type {
    CollectionResult,
    ConfirmationResult,
    PreparationResult,
  } from 'Utility/ibex/stripe/bankAccount/achV2';

  export let subscriptionId: number;

  let isLoading = false;
  let achMandateModalOpen: boolean = false;

  const onAchMandateModalClosed = (mandateAccepted: boolean) => {
    achMandateModalOpen = false;
    if (mandateAccepted) {
      onMandateAccepted();
    }
  };

  const onMandateAccepted = async () => {
    isLoading = true;

    try {
      const preparationResult: PreparationResult =
        await prepare(subscriptionId);

      isLoading = false;
      const collectionResult: CollectionResult =
        await collectAccountDetails(preparationResult);
      isLoading = true;

      if (collectionResult.status === 'requires_confirmation') {
        const confirmationResult: ConfirmationResult = await confirmSetupIntent(
          preparationResult.clientSecret
        );

        if (confirmationResult.status === 'succeeded') {
          achV2BankAccountsStore.addForSetupIntent(confirmationResult);
        } else if (
          confirmationResult.next_action?.type === 'verify_with_microdeposits'
        ) {
          showMicrodepositsVerificationNotice($userEmail);
        } else {
          alerts.add(
            'danger',
            'Something went wrong. Please try again later.',
            true,
            true
          );
        }
      }
    } catch (error) {
      alerts.add('danger', error.message, true, true);
    } finally {
      isLoading = false;
    }
  };
</script>

<div class="mt-3">
  <ConnectAccountButton
    {isLoading}
    onClick={() => (achMandateModalOpen = true)}
  />
</div>

<AchMandateModal
  bind:isOpen={achMandateModalOpen}
  close={onAchMandateModalClosed}
/>
