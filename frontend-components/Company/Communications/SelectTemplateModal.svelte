<script lang="ts">
  import {onMount} from 'svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import TemplatesMenu from 'Components/Company/Communications/TemplatesMenu.svelte';
  import type {SvelteComponentTyped} from 'svelte';
  import {
    getEmailTemplates,
    getEmailTemplate,
    selectedTemplate,
  } from 'Utility/companies/communications/emailEditor';
  import {alerts} from 'Store/globalStore';

  export let emailEditor: SvelteComponentTyped;
  export let companyId: number;
  export let isOpen: boolean = false;

  let modalEl: SvelteComponentTyped;
  let isLoading: boolean = false;

  const toggleModal = (state: boolean): void => {
    isOpen = state;
  };

  const onHandleStartTemplate = async (): Promise<void> => {
    try {
      if ($selectedTemplate.id !== 0) {
        isLoading = true;
        await getEmailTemplate(companyId, $selectedTemplate.id);
        emailEditor.loadTemplate(JSON.parse($selectedTemplate.jsonContent));
        isLoading = false;
      }
      isOpen = false;
    } catch (error) {
      alerts.add('Danger', 'Something went wrong loading template');
    }
  };

  onMount(async () => {
    // Timeout for opening modal after 1 second of the page load to not lose open animation.
    setTimeout(() => {
      isOpen = true;
    }, 1000);

    await getEmailTemplates(companyId, true);
  });
</script>

<Modal
  centered
  largeContent
  keepOnOutsideClick
  bind:isOpen
  close={() => toggleModal(false)}
  id="select-template-modal"
  class="text-left"
  bind:this={modalEl}
  newLayout={true}
>
  <div slot="title">
    <div class="modal__title" data-testid="title">Templates</div>
  </div>
  <div class="select-modal-content" slot="content">
    <TemplatesMenu {companyId} />
  </div>
  <div slot="footer">
    <button
      type="submit"
      class="btn btn-outline-primary"
      data-testid="cancel-button"
      on:click={() => toggleModal(false)}
    >
      Cancel
    </button>
    <button
      type="button"
      class="btn btn-primary"
      data-testid="start-template-button"
      on:click={onHandleStartTemplate}
      disabled={isLoading}
    >
      {isLoading ? 'Loading Template...' : 'Start with template'}
    </button>
  </div>
</Modal>

<style lang="postcss">
  .modal__title {
    font-weight: 500;
    font-size: 1.125rem;
    line-height: 1.75rem;
    margin-bottom: 0.25rem;
    color: #101828;
  }

  .select-modal-content {
    & :global(button) {
      outline: none;
    }
  }
</style>
