<script lang="ts">
  import RerunAlloySearch from 'Components/ibex/responses/documents/RerunAlloySearch.svelte';
  import LoadingSpinner from 'Components/ui/LoadingSpinner.svelte';
  import {deal, investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {selectedProfileId} from 'Store/ibex/checkouts/profileStore';
  import {
    investorProfile,
    searchEntitiesStore,
  } from 'Store/rerunAlloySearchStore';
  import {getSearchEntities} from 'Utility/searchEntities/fetchData';
  import {onMount} from 'svelte';
  import {get} from 'svelte/store';
  import {currentUserId} from 'Store/currentUserIdStore';
  import {fetchSummaryUrl} from 'Store/ibex/checkouts/checkoutStateStore';

  export let id: string;
  export let opened: boolean;
  export let onFinish: Function;

  let isOpen = false;
  onMount(async () => {
    const searchEntities = await getSearchEntities($deal.id, $investor.id);
    searchEntitiesStore.set(searchEntities);

    await investorProfile.loadProfile(get(selectedProfileId));

    isOpen = true;
  });

  const submit = async () => {
    // we'll redirect the user to the next page when the update is done
    onFinish();

    window.location.href = await fetchSummaryUrl($deal.id, $investor.id);
  };
</script>

{#if opened}
  {#if isOpen}
    <div
      class="mt-2 document-upload-section"
      data-testId="container-{id}-section"
    >
      <RerunAlloySearch
        dealId={$deal.id}
        investorId={$investor.id}
        currentUserId={$currentUserId}
        investorProfileId={$selectedProfileId}
        searchEntities={$searchEntitiesStore}
        showAccordions={true}
        onSubmit={submit}
      />
    </div>
  {:else}
    <LoadingSpinner />
  {/if}
{/if}

<style lang="postcss">
  .document-upload-section {
    padding: 1rem;
    border-radius: 8px;
    border: 1px solid #f2f4f7;
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
  }
</style>
