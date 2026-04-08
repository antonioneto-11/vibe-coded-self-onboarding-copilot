<script lang="ts">
  import Dropdown from 'Components/Common/Dropdowns/ThreeDotsDropdown.svelte';
  import {deleteAssociate, resendEmail} from 'Utility/companies/settings/team';
  import type {Associate} from 'Store/companiesStore';
  import EditAssociateForm from 'Components/Company/Home/EditAssociateForm.svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  export let selectedAssociate: Associate;

  let showEditModal: boolean = false;

  const openEditModal = () => {
    showEditModal = true;
  };
</script>

<Dropdown>
  <div slot="buttons-list">
    <button
      class={$newStyleStore
        ? 'new-button'
        : 'btn btn-link btn-sm action-button edit-button'}
      on:click={() => resendEmail(selectedAssociate)}
      >Resend invite email</button
    >
    <button
      class={$newStyleStore
        ? 'new-button'
        : 'btn btn-link btn-sm action-button'}
      on:click={() => openEditModal()}>Edit</button
    >
    <button
      class={$newStyleStore
        ? 'new-button'
        : 'btn btn-link btn-sm action-button'}
      on:click={() => deleteAssociate(selectedAssociate)}>Delete</button
    >
  </div>
</Dropdown>

<EditAssociateForm
  associate={selectedAssociate}
  bind:isOpen={showEditModal}
  calledFromActionButton={false}
/>

<style lang="postcss">
  .new-button {
    width: 14rem;
    padding: 0.5rem 1rem;
    border: none;
    overflow: hidden;
    color: #4c4c4c;
    text-overflow: ellipsis;
    font-size: 0.875rem;
    line-height: 1.25rem;
    text-align: left;
    background: none;
  }

  .new-button:hover {
    background: #f1f1f1;
    border-radius: 0.2rem;
  }

  .action-button {
    display: block;
  }

  .edit-button {
    text-align: left;
  }
</style>
