<script lang="ts">
  import {onMount} from 'svelte';
  import Button from 'Components/Common/Form/Button.svelte';
  import Modal from 'Components/Common/Modal/Modal.svelte';
  import RerunAlloySearch from 'Components/ibex/responses/documents/RerunAlloySearch.svelte';
  import {
    investorProfile,
    searchEntitiesStore,
  } from 'Store/rerunAlloySearchStore';
  import {getSearchEntities} from 'Utility/searchEntities/fetchData';

  export let dealId: number;
  export let investorId: number;
  export let investorProfileId: number;
  export let currentUserId: number = null;

  let isOpen: boolean = false;
  onMount(async () => {
    const searchEntities = await getSearchEntities(dealId, investorId);
    searchEntitiesStore.set(searchEntities);

    await investorProfile.loadProfile(investorProfileId);
    isOpen = true;
  });

  const close = (): void => {
    isOpen = false;
  };

  const submit = async () => {
    setTimeout(() => {
      close();
      window.location.reload();
    }, 3000);
  };
</script>

<Modal
  {isOpen}
  {close}
  centered
  showHeader={false}
  showClose={false}
  newLayout
  largeContent
>
  <div slot="content" class="modal-rerun-alloy px-4 pb-3 pt-1">
    <RerunAlloySearch
      {dealId}
      {investorId}
      {investorProfileId}
      {currentUserId}
      searchEntities={$searchEntitiesStore}
      onSubmit={submit}
    >
      <div slot="left-button">
        <Button
          type="button"
          on:click={close}
          class="btn-lg btn-outline-light"
          id="modal-rerun-alloy-cancel"
        >
          Cancel
        </Button>
      </div>
    </RerunAlloySearch>
  </div>
</Modal>

<style lang="postcss">
  .modal-rerun-alloy {
    & :global(.rerun-alloy-title) {
      margin-top: 1rem;
    }
  }
</style>
