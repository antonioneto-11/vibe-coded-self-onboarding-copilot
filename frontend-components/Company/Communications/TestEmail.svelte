<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import CheckCircleRounded from 'Components/Common/icons/CheckCircleRounded.svelte';
  import type {SvelteComponentTyped} from 'svelte';

  export let isLoading: boolean;
  export let buttonCondition: boolean = true;

  const dispatchEvent = createEventDispatcher();

  let isOpen: boolean = false;
  let modalEl: SvelteComponentTyped;

  const toggleModal = (state: boolean): void => {
    isOpen = state;
    modalEl.toggleNoScroll();
  };

  const onSubmit = () => {
    dispatchEvent('submit');
    toggleModal(true);
  };
</script>

{#if buttonCondition}
  <button
    type="button"
    class="btn btn-link btn-sm"
    on:click={() => onSubmit()}
    data-testid="test-email-button"
    disabled={isLoading}
  >
    Send Test Email
  </button>
{/if}

<Modal
  {isOpen}
  close={() => toggleModal(false)}
  id="testEmailModal"
  class="text-center"
  bind:this={modalEl}
>
  <div slot="title">
    <h4 class="modal-title" id="modalTitle">
      <i class="fas fa-fw fa-sm fa-question-circle text-neutral" />
      Test Email
    </h4>
  </div>
  <div slot="content">
    <div class="content-box">
      <h5 class="content-box-text" data-testid="confirmation-modal-content">
        Email is sent to your inbox!
        <CheckCircleRounded />
      </h5>
    </div>
  </div>
  <div slot="footer">
    <button
      type="button"
      class="btn btn-link"
      on:click={() => toggleModal(false)}
    >
      OK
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
