<script lang="ts">
  import ModalForm, {ModalActions} from './ModalForm.svelte';
  import type {ApiSettingsStore} from 'Store/developer/apiSettingsStore';

  let isModalOpened = false;

  const openModal = () => {
    isModalOpened = true;
  };
  const closeModal = () => {
    isModalOpened = false;
  };

  export let entityName: string;
  export let keysStore: ApiSettingsStore;
</script>

<button class="btn btn-primary" on:click={openModal}>
  <i class="fal fa-fw fa-sm fa-plus" />
  {`Create New ${entityName}`}
</button>

<ModalForm
  {isModalOpened}
  {entityName}
  {keysStore}
  action={ModalActions.Create}
  on:closeModal={closeModal}
/>
