<script lang="ts">
  import TextArea from 'Components/Common/FormManager/TextArea.svelte';
  import {requestRefund} from 'Utility/investors/requestRefund';
  import ConfirmationModal from 'Components/Common/Modal/Confirmation.svelte';

  export let show: boolean;
  export let investorId: number;

  let showConfirmationModal: boolean = false;
  let showRequestRefundConfirmationModal: boolean = false;
  let confirmedSubmitButton: boolean = false;

  let requestRefundReason: string = '';

  const closeModal = () => {
    show = false;
  };

  const handleChange = event => {
    requestRefundReason = event.target.value;
  };

  const handleRequestRefund = async () => {
    confirmedSubmitButton = true;

    const response = await requestRefund(investorId);
    if (response) {
      show = false;
      showRequestRefundConfirmationModal = true;
    }
  };

  const handleRequestRefundConfirm = () => {
    showRequestRefundConfirmationModal = false;
    window.location.reload();
  };

  const openConfirmationModal = () => {
    showConfirmationModal = true;
  };

  $: requestRefundButtonDisabled = requestRefundReason === '' ? 'disabled' : '';
  $: requestRefundConfirmButtonDisabled = confirmedSubmitButton ? true : false;
</script>

{#if show}
  <div class="modal d-block" data-testid="request-refund-modal">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header request-refund-header">
          <div class="request-refund-title">Refund Investment</div>
          <div
            class="close close-modal-icon"
            data-testid="request-refund-modal-close-icon"
            on:click={closeModal}
          >
            <i class="fal fa-fw fa-times" />
          </div>
        </div>
        <div class="modal-body request-refund-separator">
          <TextArea
            name="request-refund-reason"
            label="Please describe your reason for refund?"
            class="request-refund-input"
            bind:value={requestRefundReason}
            on:change={handleChange}
            isFocused={false}
          />
        </div>
        <div
          class="modal-footer text-right bg-transparent request-refund-separator"
        >
          <div
            class="request-refund-button {requestRefundButtonDisabled}"
            on:click={openConfirmationModal}
            data-testid="request-refund-modal-button"
          >
            <span class="text-white">Request Refund</span>
          </div>
        </div>
      </div>
    </div>
  </div>

  <ConfirmationModal
    bind:show={showConfirmationModal}
    action={handleRequestRefund}
    message={'Are you sure you want to request refund?'}
    textBody=""
    isButtonDisabled={requestRefundConfirmButtonDisabled}
  />
{/if}

<ConfirmationModal
  bind:show={showRequestRefundConfirmationModal}
  showCancelButton={false}
  action={handleRequestRefundConfirm}
  on:close={handleRequestRefundConfirm}
  message="Request Refund"
  textBody="Your refund request has been submitted. You will receive a confirmation email shortly with more details."
  confirmationModalTestId="request-refund-confirm-modal"
  submitButtonTestId="request-refund-confirm-submit-button"
/>

<style lang="postcss">
  .request-refund-title {
    color: #526582;
    font-size: 1rem;
    font-style: normal;
    font-weight: 500;
  }

  .request-refund-header {
    padding: 1.563rem 0.75rem 1.563rem 1.5rem;
  }

  .request-refund-button {
    cursor: pointer;
    background-color: #29a197;
    border-radius: 12.5rem;
    padding: 0.625rem 1.25rem;
    margin: 1rem 0rem;

    &.disabled {
      background-color: #e2e2e2;
    }
  }

  .request-refund-input {
    min-height: 25vh;
  }

  .request-refund-separator {
    border-bottom: 1px solid #ceccca;
  }

  .close-modal-icon {
    cursor: pointer;
  }
</style>
