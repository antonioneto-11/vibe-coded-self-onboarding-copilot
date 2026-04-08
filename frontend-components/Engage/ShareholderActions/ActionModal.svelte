<script lang="ts">
  import Form from 'Components/Common/Form/Form.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import type {SvelteComponentTyped} from 'svelte';
  import type {ValidationSchema} from 'Utility/validations/types';
  import ActionButton from 'Components/Engage/ShareholderActions/ActionButton.svelte';

  let isOpen: boolean = false;
  let modalEl: SvelteComponentTyped;
  let isLoading: boolean = false;
  let formEl: SvelteComponentTyped;

  export let isDataComplete: boolean = false;
  export let submitForm: Function;
  export let reset: Function;
  export let id: string;
  export let buttonText: string;
  export let validationSchema: ValidationSchema;
  export let modalTitle: string;
  export let modalText: string;

  const toggleModal = async (state: boolean): Promise<void> => {
    if (!state) {
      formEl.resetErrors();
      reset();
    }
    isOpen = state;
    modalEl.toggleNoScroll();
  };

  const onSubmit = async (event: CustomEvent): Promise<void> => {
    if (event.detail.isValid) {
      isLoading = true;
      await submitForm(event?.detail?.data);
      toggleModal(false);
      isLoading = false;
    }
  };
</script>

<div class="{id}-modal">
  <ActionButton
    onClickHandler={() => toggleModal(true)}
    content={buttonText}
    testId={id}
  />
  <Form on:submit={onSubmit} {validationSchema} groupData bind:this={formEl}>
    <Modal
      centered
      large
      bind:isOpen
      close={() => toggleModal(false)}
      id="modal-{id}"
      class="text-left"
      bind:this={modalEl}
      newLayout={true}
    >
      <div slot="title">
        <div class="modal__title" data-testid="title">{modalTitle}</div>
        <span class="modal__text" data-testid="text">{modalText}</span>
      </div>
      <div slot="content">
        <slot name="contentSlot" />
      </div>
      <div slot="footer">
        <button
          type="submit"
          class="modal__button modal__button--confirm"
          data-testid="save-button"
          disabled={!isDataComplete || isLoading}
        >
          {isLoading ? 'Submitting...' : 'Submit Request'}
        </button>
      </div>
    </Modal>
  </Form>
</div>

<style lang="postcss">
  .modal__title {
    font-weight: 500;
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-bottom: 0.25rem;
    color: #101828;
  }

  .modal__text {
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #667085;
    padding-right: 1.25rem;
    margin-bottom: 1rem;
  }

  .modal__button {
    padding: 0.625rem 1rem;
    background: #ffffff;
    border: 0.065rem solid #d9d9d9;
    box-sizing: border-box;
    box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;

    &:focus {
      outline: none;
    }
  }

  .modal__button--confirm {
    color: white;
    background: #c20000;
    border: none;
    margin-left: 0.5rem;

    &:disabled {
      opacity: 0.8;
    }
  }
</style>
