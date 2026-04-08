<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import type {Associate} from 'Store/companiesStore';
  import {associatesStore} from 'Store/engage/issuer/CompanyAssociatesStore';
  import type {SvelteComponentTyped} from 'svelte';

  export let associate: Associate;
  export let calledFromActionButton: boolean = true;

  export let isOpen: boolean = false;
  let modalEl: SvelteComponentTyped;

  const toggleModal = (state: boolean): void => {
    isOpen = state;
    modalEl.toggleNoScroll();
  };

  const onSubmit = async () => {
    await associatesStore.updateAssociate(associate, associate.id);
    toggleModal(false);
  };
</script>

{#if calledFromActionButton}
  <span
    class="edit-button"
    on:click={() => toggleModal(true)}
    on:keydown={() => toggleModal(true)}
    role="button"
    tabindex="0"
    data-testid="edit-associate-button"
  >
    Edit
  </span>
{/if}

<form on:submit|preventDefault={onSubmit}>
  <Modal
    centered
    large
    {isOpen}
    close={() => toggleModal(false)}
    id="editAssociateModal"
    class="text-left"
    bind:this={modalEl}
  >
    <div slot="title">
      <h4 class="modal-title font-weight-bold" id="modalTitle">
        <span class="text-neutral">Edit</span>
        <span class="text-muted">{associate.fullName}</span>
      </h4>
    </div>
    <div slot="content">
      <div class="admin-container">
        <input
          class="admin-input"
          bind:checked={associate.companyAdmin}
          id="company_admin"
          type="checkbox"
        />
        <label class="admin-label" for="company_admin">
          Grant administration privileges
          <small>
            If the associate is granted administration privileges, they'll be
            able to manage company documents, news releases, and shareholders on
            behalf of Demonstration Corporation.
          </small>
        </label>
      </div>
    </div>
    <div slot="footer">
      <button
        type="button"
        class="btn btn-link"
        on:click={() => toggleModal(false)}>Cancel</button
      >
      <button type="submit" class="btn btn-primary">Save Changes</button>
    </div>
  </Modal>
</form>

<style lang="postcss">
  .edit-button {
    color: var(--primary);
    padding: 3px;
  }

  .admin-container {
    position: relative;
    display: block;
    padding-left: 2.25rem;
    margin-top: 8px;
    margin-bottom: 8px;
  }

  .admin-input {
    position: absolute;
    opacity: 0;

    &:checked ~ .admin-label::before {
      border-color: var(--primary);
      background-color: var(--primary);
    }

    &:checked ~ .admin-label::after {
      background-color: #fff;
      transform: translateX(0.75rem);
    }
  }

  .admin-label {
    position: relative;
    display: flex;
    flex-direction: column;
    color: #504c49;

    & small {
      color: #857f7a;
      font-size: 12.4px;
      line-height: 19.2px;
    }

    &::before {
      display: block;
      position: absolute;
      content: '';
      background-color: #fff;
      border: #857f7a solid 1px;
      box-shadow: inset 0 1px 1px rgb(0 0 0 / 8%);
      height: 1rem;
      top: 0.25rem;
      left: -2.25rem;
      pointer-events: all;
      border-radius: 0.5rem;
      transition:
        background-color 0.15s ease-in-out,
        border-color 0.15s ease-in-out,
        box-shadow 0.15s ease-in-out;
      width: 1.75rem;
    }

    &::after {
      display: block;
      position: absolute;
      content: '';
      top: calc(0.25rem + 2px);
      left: calc(-2.25rem + 2px);
      width: calc(1rem - 4px);
      height: calc(1rem - 4px);
      background-color: #857f7a;
      border-radius: 0.5rem;
      transition:
        transform 0.15s ease-in-out,
        background-color 0.15s ease-in-out,
        border-color 0.15s ease-in-out,
        box-shadow 0.15s ease-in-out,
        -webkit-transform 0.15s ease-in-out;
    }
  }
</style>
