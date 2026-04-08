<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {DocumentFormType} from 'Store/engage/issuer/CompanyDocumentsStore';
  import type {SvelteComponentTyped} from 'svelte';

  export let scheduleDocument: boolean;
  export let hasDocument: boolean = false;

  export let toggleFormType: (state: string) => void;
  export let isLoading: boolean;
  export let sendNotification: boolean;

  let isOpen: boolean = false;
  let modalEl: SvelteComponentTyped;

  const toggleModal = (state: boolean): void => {
    isOpen = state;
    modalEl.toggleNoScroll();
  };

  const internalToggleFormType = (): void => {
    if (scheduleDocument) {
      toggleFormType(DocumentFormType.Schedule);
    } else {
      if (hasDocument) {
        toggleFormType(DocumentFormType.SaveAndShare);
      } else {
        toggleFormType(DocumentFormType.Share);
      }
    }
    toggleModal(false);
  };

  const displayNotificationText = (): string => {
    let notificationText: string = '';

    if (sendNotification) {
      notificationText = scheduleDocument
        ? ', and they will be notified by email at that time.'
        : ', and they will be notified by email.';
    }
    return notificationText;
  };
</script>

<button
  type="button"
  class="btn btn-primary"
  on:click={() => toggleModal(true)}
  data-testid="confirmation-modal-button"
  disabled={isLoading}
>
  {scheduleDocument ? 'Schedule' : 'Share'}
</button>

<Modal
  large
  {isOpen}
  close={() => toggleModal(false)}
  id="newDocModal"
  class="text-left"
  bind:this={modalEl}
>
  <div slot="title">
    <h4 class="modal-title font-weight-bold" id="modalTitle">
      <span class="text-neutral">Share document?</span>
    </h4>
  </div>
  <div slot="content">
    <div class="content-box">
      <i class="content-box-icon fa fa-2x fa-question-circle" />
      <h5 class="content-box-text" data-testid="confirmation-modal-content">
        {#if scheduleDocument}
          This document will be shared with your selected members on the
          selected date{displayNotificationText()}
        {:else}
          This document will be shared with your selected members{displayNotificationText()}
        {/if}
      </h5>
    </div>
  </div>
  <div slot="footer">
    <button
      type="button"
      data-testid="cancel-document-button"
      class="btn btn-link"
      on:click={() => toggleModal(false)}>Cancel</button
    >
    <button
      type="submit"
      class="btn btn-primary"
      data-testid="share-document-button"
      on:click={() => internalToggleFormType()}
      disabled={isLoading}>{scheduleDocument ? 'Schedule' : 'Share'}</button
    >
  </div>
</Modal>

<style>
  .content-box {
    display: flex;
    align-items: flex-start;
  }

  .content-box-text {
    color: #504c49;
    font-size: 1.25rem;
    font-weight: 500;
  }

  .content-box-icon {
    color: var(--primary);
    margin-right: 1rem;
  }
</style>
