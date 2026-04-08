<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import type {SvelteComponentTyped} from 'svelte';
  import {communication} from 'Store/engage/issuer/CompanyCommunicationsStore';

  export let scheduleNews: boolean;
  export let onSubmit: () => void;
  export let isLoading: boolean;
  export let selectedTime: string;
  export let sendNotification: boolean;
  export let updateNewsFeed: boolean;
  export let showShareholdersBar: boolean = true;

  let isOpen: boolean = false;
  let modalEl: SvelteComponentTyped;
  let isComplete: boolean = false;

  const toggleModal = (state: boolean): void => {
    isOpen = state;
    modalEl.toggleNoScroll();
  };

  const internalToggleFormType = (): void => {
    if (isComplete) {
      isLoading = !isLoading;
      onSubmit();
      toggleModal(false);
    }
  };

  const selectedDate = (): Date => {
    return new Date(selectedTime);
  };

  const notificationText = (): string => {
    const sharedVia = updateNewsFeed
      ? "This news release will be shared on the member's page"
      : 'This news release will only be shared via email';

    const scheduled = scheduleNews
      ? ` with your selected members on ${selectedDate()}`
      : '';

    let emailNotification: string = '';

    if (updateNewsFeed) {
      emailNotification = sendNotification
        ? `, and ${
            scheduleNews ? 'they' : 'members'
          } will be notified by email${scheduleNews ? ' at that time' : ''}`
        : ', an email will not be sent';
    }

    return `${sharedVia}${scheduled}${emailNotification}.`;
  };

  const verifyCommunication = () => {
    if (
      showShareholdersBar ||
      $communication?.shareholderIds?.length > 0 ||
      $communication?.taggedCompanyCommunicationsAttributes?.length ||
      $communication?.shareWith
    ) {
      isComplete = true;
    } else {
      isComplete = false;
    }
  };

  $: ($communication || showShareholdersBar) && verifyCommunication();
</script>

<button
  type="button"
  class="btn btn-primary"
  on:click={() => toggleModal(true)}
  data-testid="confirmation-modal-button"
  disabled={isLoading || (!isLoading && !isComplete)}
>
  {scheduleNews ? 'Schedule' : 'Send'}
</button>

<Modal
  {isOpen}
  close={() => toggleModal(false)}
  id="newCommunicationModal"
  class="text-left"
  bind:this={modalEl}
>
  <div slot="title">
    <h4 class="modal-title" id="modalTitle">
      <i class="fas fa-fw fa-sm fa-question-circle text-neutral" />
      Share News Release?
    </h4>
  </div>
  <div slot="content">
    <div class="content-box">
      <h5 class="content-box-text" data-testid="confirmation-modal-content">
        {notificationText()}
      </h5>
    </div>
  </div>
  <div slot="footer">
    <button
      type="button"
      class="btn btn-link"
      on:click={() => toggleModal(false)}
    >
      Cancel
    </button>
    <button
      type="submit"
      class="btn btn-primary"
      on:click={() => internalToggleFormType()}
      disabled={isLoading}
      data-testid="newsfeed-submit-button"
    >
      {scheduleNews ? 'Schedule' : 'Share'}
    </button>
  </div>
</Modal>

<style>
  .content-box {
    display: flex;
    align-items: flex-start;
  }

  .content-box-text {
    color: #504c49;
    font-size: 1rem;
    font-weight: 300;
  }
</style>
