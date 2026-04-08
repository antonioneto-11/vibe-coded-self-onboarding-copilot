<script lang="ts">
  import TrashCanIcon from 'Components/Common/icons/TrashCan.svelte';
  import {deleteInvestment} from 'Utility/investors/deleteInvestment';
  import ConfirmationModal from 'Components/Common/Modal/Confirmation.svelte';

  export let show: boolean;

  export let investorId: number;

  let showConfirmationModal: boolean = false;
  let confirmedSubmitButton: boolean = false;

  const openConfirmationModal = () => {
    showConfirmationModal = true;
  };

  const handleDeleteInvestment = async () => {
    confirmedSubmitButton = true;

    const response = await deleteInvestment(investorId);

    if (response) {
      closeModal();

      window.location.reload();
    }
  };

  const closeModal = () => {
    show = false;
  };
</script>

{#if show}
  <div class="modal d-block" data-testid="delete-investment-modal">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header delete-investment-header">
          <div class="delete-investment-title">Delete investment</div>
          <div
            class="close close-modal-icon"
            on:click={closeModal}
            data-testid="delete-investment-modal-close-icon"
          >
            <i class="fal fa-fw fa-times" />
          </div>
        </div>
        <div class="modal-body delete-investment-content separator">
          <span class="delete-investment-content-text">
            This will lead to losing out on any information regarding this
            specific investment. Are you sure you want to delete investment?
          </span>
        </div>
        <div class="modal-footer text-right bg-transparent separator">
          <div class="footer-button text-white">
            <TrashCanIcon color="#FFFFFF" viewBoxParams="0 1 20 20" />
            <span
              class="text-white"
              on:click={openConfirmationModal}
              data-testid="delete-investment-modal-button"
              >Delete investment</span
            >
          </div>
        </div>
      </div>
    </div>
  </div>

  <ConfirmationModal
    bind:show={showConfirmationModal}
    action={handleDeleteInvestment}
    message={'Are you sure you want to delete investment?'}
    textBody=""
    isButtonDisabled={confirmedSubmitButton}
  />
{/if}

<style lang="postcss">
  .delete-investment-content-text {
    display: block;
    color: #475467;
    font-weight: 400;
    font-size: 1rem;
    margin: 1rem;
  }

  .delete-investment-content {
    background-color: #fafaf9;
  }

  .delete-investment-title {
    color: #526582;
    font-size: 1.2rem;
    font-style: normal;
    font-weight: 600;
  }

  .delete-investment-header {
    padding: 1.563rem 0.75rem 1.563rem 1.5rem;
  }

  .footer-button {
    cursor: pointer;
    background-color: #d92d20;
    border-radius: 12.5rem;
    padding: 0.625rem 1.25rem;
    margin: 1rem 0rem;
  }

  .separator {
    border-bottom: 1px solid #ceccca;
  }

  .close-modal-icon {
    cursor: pointer;
  }
</style>
