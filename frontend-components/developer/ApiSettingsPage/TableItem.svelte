<script lang="ts">
  import ModalForm, {ModalActions} from './ModalForm.svelte';

  import type {
    Application,
    ApiSettingsStore,
  } from 'Store/developer/apiSettingsStore';

  export let application: Application;
  export let entityName: string;
  export let keysStore: ApiSettingsStore;

  let isModalOpened = false;
  let action = ModalActions.Show;

  const formatDate = (date: string | null): string => {
    if (!date) return '';

    const event = new Date(date);
    return event.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const openViewDetails = () => {
    isModalOpened = true;
    action = ModalActions.Show;
  };

  const openEditModal = () => {
    if (!application.canEdit) return;

    isModalOpened = true;
    action = ModalActions.Edit;
  };

  const closeModal = () => {
    isModalOpened = false;
  };
</script>

<tr>
  <td>{application.name}</td>
  <slot />
  <td>{formatDate(application.lastUsedAt)}</td>
  <td>{formatDate(application.createdAt)}</td>
  <td>
    <button class="action btn btn-link" on:click={openViewDetails}>
      View Details
    </button>
    <button
      class="action btn btn-link"
      on:click={openEditModal}
      disabled={!application.canEdit}
    >
      Edit
    </button>
    <ModalForm
      {isModalOpened}
      {action}
      {application}
      {entityName}
      {keysStore}
      on:closeModal={closeModal}
    />
  </td>
</tr>

<style>
  .action + .action {
    margin-left: 0.5rem;
  }
</style>
