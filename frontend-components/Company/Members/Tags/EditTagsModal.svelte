<script lang="ts">
  import Form from 'Components/Common/Form/Form.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import {
    bulkMemberTagsStore,
    bulkRemoveTagsStore,
  } from 'Store/engage/issuer/MemberTagsStore';
  import {membersFilterStore} from 'Store/engage/issuer/ShareholdersStore';
  import type {SvelteComponentTyped} from 'svelte';
  import {createEventDispatcher} from 'svelte';
  import BulkTags from './BulkTags.svelte';
  import CommonTags from './CommonTags.svelte';

  const dispatch = createEventDispatcher();

  let modalEl: SvelteComponentTyped;
  export let isOpen: boolean = false;
  let isLoading: boolean = false;

  const toggleModal = async (state: boolean): Promise<void> => {
    isOpen = state;
    if (!state) {
      bulkRemoveTagsStore.set([]);
    }
    modalEl.toggleNoScroll();
  };

  const onSubmit = async (): Promise<void> => {
    isLoading = true;
    if ($bulkMemberTagsStore.length > 0) {
      await bulkMemberTagsStore.bulkAddTags(
        $membersFilterStore.map(member => member.id),
        $bulkMemberTagsStore
      );
    }

    if ($bulkRemoveTagsStore.length > 0) {
      await bulkRemoveTagsStore.bulkRemoveTags(
        $membersFilterStore.map(member => member.id),
        $bulkRemoveTagsStore
      );
    }

    dispatch('reset-table');
    bulkMemberTagsStore.set([]);
    bulkRemoveTagsStore.set([]);
    isLoading = false;
    isOpen = false;
  };
</script>

<Modal
  centered
  large
  bind:isOpen
  close={() => toggleModal(false)}
  id="newIngestionModal"
  class="text-left"
  bind:this={modalEl}
  newLayout={true}
>
  <div slot="title">
    <div class="modal__title">Edit Tags</div>
    <span class="modal__text"
      >Bulk tag selected members and remove common tags to keep track of your
      audience</span
    >
  </div>

  <div slot="content">
    <BulkTags />
    <CommonTags />
  </div>
  <div slot="footer">
    <Form on:submit={onSubmit}>
      <button
        type="button"
        class="modal__button"
        on:click={() => toggleModal(false)}
        data-testid="cancel-button"
      >
        Cancel
      </button>
      <button
        type="submit"
        class="modal__button modal__button--confirm"
        disabled={isLoading ||
          ($bulkMemberTagsStore.length === 0 &&
            $bulkRemoveTagsStore.length === 0)}
        data-testid="save-button"
      >
        {#if isLoading}
          Saving...
        {:else}
          Save Changes
        {/if}
      </button>
    </Form>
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
    background: #2e9990;
    border: none;
    margin-left: 0.5rem;

    &:disabled {
      opacity: 0.8;
    }
  }
</style>
