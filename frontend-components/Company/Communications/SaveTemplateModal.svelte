<script lang="ts">
  import Form from 'Components/Common/Form/Form.svelte';
  import Input from 'Components/Common/Form/Input.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import type {SvelteComponentTyped} from 'svelte';
  import type {ValidationSchema} from 'Utility/validations/types';
  import errors from 'Store/FormValidationStore';

  export let isOpen: boolean = false;
  export let onSubmit: () => void;
  export let isLoading: boolean = false;
  export let templateName: string = '';

  let modalEl: SvelteComponentTyped;
  let formEl: SvelteComponentTyped;
  let isDataComplete: boolean = false;

  const validationSchema: ValidationSchema = {
    name: 'required|label:[name]|message:[You must enter a template name before saving]',
  };

  const toggleModal = async (state: boolean): Promise<void> => {
    isOpen = state;
    errors.set({});
    if (!state) {
      templateName = '';
    }
  };

  const onHandleSubmit = async (event: CustomEvent): Promise<void> => {
    if (event.detail.isValid) {
      isLoading = true;
      onSubmit();
    }
  };

  $: {
    if (templateName) {
      isDataComplete = true;
    } else {
      isDataComplete = false;
    }
  }

  $: if (isOpen) {
    errors.set({});
  } else {
    templateName = '';
  }
</script>

<Form
  on:submit={onHandleSubmit}
  {validationSchema}
  groupData
  bind:this={formEl}
>
  <Modal
    centered
    large
    bind:isOpen
    close={() => toggleModal(false)}
    id="save-template-modal"
    class="text-left"
    bind:this={modalEl}
    newLayout={true}
  >
    <div slot="title">
      <div class="modal__title" data-testid="title">Save Template</div>
    </div>
    <div slot="content">
      <div class="form-group">
        <div class="form-label">Template Name</div>
        <div class="form-field">
          <Input
            name="name"
            type="text"
            placeholder="Template Name"
            bind:value={templateName}
            newLayout
          />
        </div>
      </div>
    </div>
    <div slot="footer">
      <button
        type="button"
        class="btn btn-outline-primary"
        data-testid="cancel-button"
        on:click={() => toggleModal(false)}
      >
        Cancel
      </button>
      <button
        type="submit"
        class="btn btn-primary"
        data-testid="save-button"
        disabled={!isDataComplete || isLoading}
      >
        {isLoading ? 'Saving...' : 'Save'}
      </button>
    </div>
  </Modal>
</Form>

<style lang="postcss">
  .modal__title {
    font-weight: 500;
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-bottom: 0.25rem;
    color: #101828;
  }

  .form-label {
    color: #344054;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    margin-bottom: 0.5rem;
    max-width: 17.5rem;
    flex: 1;
  }
</style>
