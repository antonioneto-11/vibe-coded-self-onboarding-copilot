<script lang="ts">
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {
    associatesStore,
    currentAssociateStore as currentAssociate,
  } from 'Store/engage/issuer/CompanyAssociatesStore';
  import type {SvelteComponentTyped} from 'svelte';
  import AssociateFields from './AssociateFields.svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import PlusIcon from 'Components/Common/icons/PlusIcon.svelte';
  import InviteTeamMemberModal from './InviteTeamMemberModal.svelte';

  export let title: string = '';
  export let icon: string = '';

  let isOpen: boolean = false;
  let modalEl: SvelteComponentTyped;
  let isLoading: boolean = false;

  const toggleModal = (state: boolean): void => {
    isOpen = state;

    if (!modalEl) return;

    modalEl.toggleNoScroll();
  };

  const onSubmit = async () => {
    isLoading = true;
    await associatesStore.saveAssociate($currentAssociate);
    isLoading = false;
    toggleModal(false);
    currentAssociate.resetAssociate();
  };
</script>

<button
  type="button"
  class={$newStyleStore ? 'new-add-button' : 'btn add-button'}
  on:click={() => toggleModal(true)}
  data-testid="associates-button"
>
  {#if icon}
    <i class={icon} data-testid="associates-button-icon" />
  {:else}
    <PlusIcon stroke="white" />
  {/if}

  {title}
</button>

<form data-testid="associates-form" on:submit|preventDefault={onSubmit}>
  {#if $newStyleStore}
    <InviteTeamMemberModal associate={$currentAssociate} open={isOpen} />
  {:else}
    <Modal
      centered
      large
      {isOpen}
      close={() => toggleModal(false)}
      id="newAssociateModal"
      class="text-left"
      bind:this={modalEl}
    >
      <div slot="title">
        <h4 class="modal-title font-weight-bold" id="modalTitle">
          <span class="text-neutral">New</span>
          <span class="text-muted">Associate</span>
        </h4>
      </div>
      <div slot="content">
        <AssociateFields associate={$currentAssociate} />
        <div class="notice">
          <h6 class="notice-title">
            <i class="fas fa-fw fa-info-circle" /> What happens next
          </h6>
          <p class="notice-text">
            The new associate will be notified via email that they are able to
            access the company here on the platform.
          </p>
        </div>
      </div>
      <div slot="footer">
        <button
          type="button"
          class="btn btn-link"
          on:click={() => toggleModal(false)}>Cancel</button
        >
        <button type="submit" class="btn btn-primary" disabled={isLoading}>
          Add associate
        </button>
      </div>
    </Modal>
  {/if}
</form>

<style>
  .notice {
    display: flex;
    flex-direction: column;
    background-color: #dadfe7;
    border-color: #ccd2dd;
    color: #253245;
    padding: 0.75rem 1.25rem;
    margin-bottom: 1rem;
    border-radius: 0.25rem;
  }

  .notice-title {
    font-weight: 500;
    line-height: 1.2;
    font-weight: 700;
    margin-bottom: 0.5rem;
  }

  .notice-text {
    font-size: 12.4px;
  }

  .add-button {
    display: block;
    padding: 0.625rem 1rem 0.625rem 1.25rem;
    background-color: var(--primary);
    box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;
    color: #ffffff;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
  }

  @media screen and (max-width: 768px) {
    .add-button {
      display: flex;
      width: 100%;

      & :global(.add-associate-button) {
        text-align: center;
        width: 100%;
      }
    }
  }

  .new-add-button {
    display: flex;
    padding: 10px var(--5, 20px);
    justify-content: center;
    align-items: center;
    gap: 0.5rem;
    border-radius: 9999px;
    background: #29a197;
    border: none;
    color: var(--white, #fff);
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;

    &:focus {
      outline: 0;
    }
  }
</style>
