<script lang="ts">
  import type {GroupedExport} from 'Utility/deals/investors/exports';
  import ExportsGroup from './ExportsGroup.svelte';
  import NotFound from 'Components/Exports/NotFound.svelte';

  export let groupedExports: GroupedExport[] = [];
  export let hasMore = false;
</script>

<div class="exports-list">
  {#if groupedExports.length === 0}
    <NotFound />
  {:else}
    {#each groupedExports as group (`${group.related.type}-${group.related.id}`)}
      <ExportsGroup {group} />
    {/each}

    {#if hasMore}
      <div class="text-center text-sm text-gray-500 py-4">
        Showing recent exports. Use search to find older exports.
      </div>
    {/if}
  {/if}
</div>

<style>
  .exports-list {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
</style>
