<script lang="ts">
  import {ConfirmationModal} from 'Catalyst/components/ConfirmationModal';
  import {Icon} from 'Catalyst/components/Icon';

  let showDeleteConfirmation: boolean = false;
  export let taxFormType: string = 'W-9';
</script>

<div class="flex items-center gap-3">
  <a
    href="#tax-form"
    class="flex items-center gap-1 text-teal-600 text-sm font-medium no-underline cursor-pointer hover:underline"
    on:click|preventDefault
    data-testid="tax-form-link"
  >
    {taxFormType} Form
    <Icon name="open_in_new" size="16dp" />
  </a>
  <span class="w-px h-6 bg-gray-200" />
  <button
    class="flex items-center justify-center bg-transparent border-none text-gray-500 cursor-pointer p-1 rounded hover:text-gray-700 hover:bg-gray-100"
    on:click={() => (showDeleteConfirmation = true)}
    data-testid="tax-form-delete-button"
    aria-label="Delete {taxFormType} form"
  >
    <Icon name="delete" size="20dp" />
  </button>
</div>

<ConfirmationModal
  bind:open={showDeleteConfirmation}
  title="Delete {taxFormType} Form"
  message="If you confirm the {taxFormType} form deletion, you will need to start again the form creation process."
  textBody="Do you want to delete it?"
  confirmButtonLabel="Confirm"
  cancelButtonLabel="Cancel"
  onConfirm={() => {
    // TODO(ISR-251): Wire up tax form deletion API call
    console.warn('[DEV] Tax form deletion not yet implemented');
    showDeleteConfirmation = false;
  }}
  onClose={() => {
    showDeleteConfirmation = false;
  }}
  data-testid="delete-tax-form-modal"
/>
