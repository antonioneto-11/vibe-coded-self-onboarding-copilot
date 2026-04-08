<script lang="ts">
  import StatusCard from 'Components/deals/Progress/Sections/Disbursement/StatusCard.svelte';
  import {Button} from 'Catalyst/components/Button';
  import DisbursementInProgress from 'Components/deals/Progress/Sections/Disbursement/DisbursementInProgress.svelte';
  import {isSignatory, dealId} from 'Store/deals/progress/progressStore';
  import {
    disbursementRequestProjectionStore,
    disbursementRequestStatusStore,
  } from 'Store/deals/progress/disbursementRequestsStore';
  import RequestDisbursementModal from 'Components/deals/Progress/Sections/Disbursement/RequestDisbursementModal.svelte';
  import {postDisbursementRequest} from 'Utility/deals/disbursementRequests/post';
  import {alertStore} from 'Store/LocalAlertStore';

  export let fetchWarnings: () => Promise<void>;

  let modalOpen: boolean = false;

  $: isDisbursementDisabled =
    $disbursementRequestStatusStore?.startDisabled ||
    ($disbursementRequestProjectionStore?.grossDisbursementAmount
      ?.amountCents ?? 0) <= 0;

  const openModal = () => {
    modalOpen = true;
  };

  const closeModal = () => {
    modalOpen = false;
  };

  const confirmDisbursement = async () => {
    modalOpen = false;

    // Disable the button while the request is being processed
    disbursementRequestStatusStore.set({
      ...$disbursementRequestStatusStore,
      startDisabled: true,
    });

    try {
      const disbursementRequest = await postDisbursementRequest($dealId);

      disbursementRequestProjectionStore.updateLastDisbursementDate(
        disbursementRequest.createdAt
      );

      // Fetch the warnings again
      await fetchWarnings();

      alertStore.setAlert({
        type: 'success',
        message: 'Disbursement request submitted successfully!',
      });
    } catch (error) {
      console.error('Failed to create disbursement request:', error);

      // Enable the button if the request fails
      disbursementRequestStatusStore.set({
        ...$disbursementRequestStatusStore,
        startDisabled: false,
      });

      alertStore.setAlert({
        type: 'danger',
        message: 'Failed to submit disbursement request. Please try again.',
      });
    }
  };
</script>

<StatusCard
  title="Available for Disbursement"
  amount={$disbursementRequestProjectionStore?.grossDisbursementAmount
    ?.formattedAmount}
  data-testid="available-for-disbursement-card"
>
  <DisbursementInProgress slot="lastDisbursement" />
  <div slot="actionButton">
    {#if $isSignatory}
      <Button
        label="Start disbursement"
        style="outlined"
        semantic="brand"
        data-testid="start-disbursement-button"
        disabled={isDisbursementDisabled}
        on:click={openModal}
      />
    {/if}
  </div>
</StatusCard>

{#if $isSignatory}
  <RequestDisbursementModal
    bind:open={modalOpen}
    onCancel={closeModal}
    onConfirm={confirmDisbursement}
  />
{/if}
