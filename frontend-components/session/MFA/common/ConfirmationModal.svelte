<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';

  export let isOpen: boolean = false;
  export let isLoading: boolean = false;
  export let toggleModal: Function;
  export let title: string = '';
  export let description: string = '';
  export let onSubmit: Function;
  export let submitButton: string = 'Remove';

  const onCancel = () => {
    toggleModal(false);
  };
</script>

<Modal
  centered
  newLayout
  hideAllDividers
  reduceSpace
  {isOpen}
  close={onCancel}
  roundedBorders
>
  <div slot="title" class="bold">
    <h5 class="modal-title" data-testid="modal-title">{title}</h5>
  </div>
  <div slot="content" class="subtitle" data-testid="modal-content">
    <p>{description}</p>
  </div>
  <div slot="footer" class="footer-button">
    <div class="w-100">
      <button
        class="btn btn-outline-primary modal-button cancel-button"
        on:click={onCancel}
        data-testid="modal-cancel-button"
      >
        Cancel
      </button>
    </div>
    <div class="w-100">
      <button
        class="btn btn-primary modal-button submit-button"
        data-testid="modal-action-button"
        on:click={onSubmit()}
        disabled={isLoading}
      >
        {submitButton}
      </button>
    </div>
  </div>
</Modal>

<style lang="scss">
  .footer-button {
    width: 100%;
    display: flex;
    flex-direction: row;
    gap: 0.6rem;
  }

  .modal-button {
    width: 100%;
    font-size: 1rem;
    font-weight: 500;
    line-height: 1.5rem;
    padding: 0.625rem 1.125rem;
    justify-content: center;
    align-items: center;
    border-radius: 1.75rem;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);

    &.submit-button {
      background-color: #d92d20;
      border-color: #d92d20;

      &:hover,
      &:active {
        background-color: #d92d20;
        border-color: #d92d20;
      }
    }

    &:not(.disabled):active:focus {
      box-shadow: none;
    }

    &.cancel-button {
      color: #344054;
      border-color: #d0d5dd;

      &:hover,
      &:active {
        color: #344054;
        border-color: #d0d5dd;
        background-color: #f7f8f9;
      }
    }
  }
</style>
