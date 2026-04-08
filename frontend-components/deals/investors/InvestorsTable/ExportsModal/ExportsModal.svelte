<script lang="ts">
  import {onDestroy} from 'svelte';
  import {Modal} from 'Catalyst/components/Modal';
  import {SearchInput} from 'Catalyst/components/SearchInput';
  import {Tabs} from 'Catalyst/components/Tabs';
  import {TabItem} from 'Catalyst/components/TabItem';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {
    fetchExports,
    type ExportListResponse,
  } from 'Utility/deals/investors/exports';
  import {setQuery} from 'Utility/query';
  import ExportsList from './ExportsList.svelte';

  export let open = false;
  export let dealId: number | undefined = undefined;

  const POLL_INTERVAL_MS = 5000;
  const DEBOUNCE_MS = 300;

  let searchTerm = '';
  let debouncedSearchTerm = '';
  let showAllExports = false;
  let debounceTimer: ReturnType<typeof setTimeout> | null = null;

  $: activeDealId = showAllExports ? undefined : dealId;
  $: queryKey = ['exports', debouncedSearchTerm, activeDealId];
  $: exportsQuery = setQuery<ExportListResponse>(
    queryKey,
    () => fetchExports(debouncedSearchTerm || undefined, activeDealId),
    {
      refetchInterval: POLL_INTERVAL_MS,
      enabled: open,
    }
  );

  $: groupedExports = $exportsQuery.data?.grouped_exports ?? [];
  $: hasMore = $exportsQuery.data?.pagination.has_more ?? false;
  $: loading = $exportsQuery.isLoading;
  $: error = $exportsQuery.error?.message ?? null;

  const handleSearch = () => {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    debounceTimer = setTimeout(() => {
      debouncedSearchTerm = searchTerm;
    }, DEBOUNCE_MS);
  };

  const handleClear = () => {
    searchTerm = '';
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
    debouncedSearchTerm = '';
  };

  const handleClose = () => {
    open = false;
  };

  const handleTabChange = (showAll: boolean) => {
    if (showAllExports === showAll) return;
    showAllExports = showAll;
  };

  $: if (open) {
    searchTerm = '';
    debouncedSearchTerm = '';
    showAllExports = false;
  }

  onDestroy(() => {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
  });
</script>

<Modal bind:open title="Data Exports" size="lg" on:close={handleClose}>
  <svelte:fragment slot="sub_header">
    <div class="mt-4 flex items-center justify-between gap-4">
      <div class="search-container">
        <SearchInput
          bind:value={searchTerm}
          placeholder="Search for exports"
          on:input={handleSearch}
          on:clear={handleClear}
        />
      </div>
      {#if dealId}
        <div class="tab-container">
          <Tabs>
            <TabItem
              title="All exports"
              selected={showAllExports}
              on:click={() => handleTabChange(true)}
            />
            <TabItem
              title="Deal exports"
              selected={!showAllExports}
              on:click={() => handleTabChange(false)}
            />
          </Tabs>
        </div>
      {/if}
    </div>
  </svelte:fragment>

  <svelte:fragment slot="body">
    <div class="min-h-[300px] max-h-[60vh] overflow-y-auto p-4">
      {#if loading && groupedExports.length === 0}
        <div class="flex items-center justify-center h-[200px]">
          <Spinner size="md" />
        </div>
      {:else if error && groupedExports.length === 0}
        <div class="flex items-center justify-center h-[200px] text-red-500">
          {error}
        </div>
      {:else}
        <ExportsList {groupedExports} {hasMore} />
      {/if}
    </div>
  </svelte:fragment>
</Modal>

<style>
  .search-container {
    width: 280px;
  }
</style>
