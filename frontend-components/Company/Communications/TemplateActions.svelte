<script lang="ts">
  import type {EmailTemplate} from 'Utility/companies/communications/emailEditor';
  import {deleteEmailTemplate} from 'Utility/companies/communications/emailEditor';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {createEventDispatcher} from 'svelte';

  const dispatch = createEventDispatcher();

  export let template: EmailTemplate;
  export let companyId: number;

  let isOpen: boolean = false;
  let error: string = null;
  const isPublic = !template.companyId;

  const deleteTemplate = async () => {
    try {
      const response = await deleteEmailTemplate(companyId, template.id);

      if (response?.ok) {
        dispatch('templateDeleted', {templateId: template.id});
        isOpen = false;
      } else {
        const body = await response.json();
        throw new Error(body ? body.error : 'Server Error');
      }
    } catch (e) {
      error = e.message || 'An error occurred';
    }
  };

  const closeModal = (): void => {
    error = null;
    isOpen = false;
  };
</script>

<div class="dropdown" data-testid="template-actions-dropdown-{template.id}">
  <button
    class="btn btn-sm"
    type="button"
    id="dropdownMenuButton"
    data-toggle="dropdown"
    aria-haspopup="true"
    aria-expanded="false"
  >
    <i class="fas fa-ellipsis-v" />
  </button>
  <div
    class="dropdown-menu dropdown-menu-right"
    aria-labelledby="dropdownMenuButton"
  >
    <button
      class="dropdown-item action-item"
      on:click={() => (isOpen = true)}
      data-testid="template-actions-delete-{template.id}"
    >
      <i class="fas fa-trash-alt" /> Delete this template
    </button>
  </div>
</div>

<Modal
  {isOpen}
  close={() => (isOpen = false)}
  id="deleteTemplateModal"
  centered
  newLayout
  showHeader={false}
>
  <div slot="content">
    Are you sure you want to delete {template.name} from your library?
    {#if isPublic}
      WARNING: This will delete the template for all other companies as well.
    {/if}
    {#if error}
      <div class="alert alert-danger mt-2" role="alert">
        {error}
      </div>
    {/if}
  </div>
  <div slot="footer">
    <button type="button" class="btn btn-link" on:click={closeModal}>
      No
    </button>
    <button type="button" class="btn btn-primary" on:click={deleteTemplate}>
      Yes
    </button>
  </div>
</Modal>

<style lang="scss">
  .action-item {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.85rem;
    color: #5b5b5b;
  }
</style>
