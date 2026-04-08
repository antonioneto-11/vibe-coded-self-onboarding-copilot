<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';

  export let setModalOpen: Function;
  export let isOpen: boolean;
  export let isLoading: boolean;
  export let email: string;
  export let sendEmail: Function;

  const message: string =
    "We'll send an email containing instructions for the selected transaction method to the email address indicated below.";

  const closeModal = () => {
    setModalOpen(false);
  };

  const send = () => {
    sendEmail(email);
  };
</script>

<Modal
  {isOpen}
  centered
  close={closeModal}
  showClose={false}
  id="email-payment-instruction"
  data-testid="email-payment-instruction-modal"
>
  <h4 slot="title" data-testid="email-instructions-title">
    Email Payment Instructions
  </h4>

  <div slot="content" class="email-content">
    <p>{message}</p>

    <div class="mb-3 d-flex flex-row justify-content-left">
      <label
        for="staticEmail"
        class="col-form-label icon"
        data-testid="envelope-icon"
      >
        <i class="fal fa-fw fa-envelope fa-lg" />
      </label>
      <div class="col-sm-10 email-input" data-testid="email-input">
        <input type="text" class="form-control" bind:value={email} />
      </div>
    </div>
  </div>

  <div slot="footer" data-testid="email-instructions-footer">
    <div class="text-right">
      <button
        type="button"
        class="btn btn-outline-primary cancel-button"
        on:click|preventDefault={closeModal}
        data-testid="email-instructions-cancel"
      >
        Cancel
      </button>
      <button
        type="button"
        class="btn btn-primary submit-button"
        on:click|preventDefault={send}
        data-testid="email-instructions-submit"
      >
        {#if isLoading}
          Sending
          <span
            class="spinner-border spinner-border-sm"
            role="status"
            aria-hidden="true"
          />
        {:else}
          Send
        {/if}
      </button>
    </div>
  </div>
</Modal>

<style>
  .email-content {
    text-align: left;
    font-weight: 100;
    font-size: 1rem;
    line-height: 1.5rem;
  }

  .icon {
    padding-right: 1rem;
  }

  .email-input {
    padding-right: 0;
  }
</style>
