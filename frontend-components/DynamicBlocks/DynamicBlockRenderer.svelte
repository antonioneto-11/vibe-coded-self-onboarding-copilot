<script lang="ts">
  import {BLOCK_REGISTRY} from './registry';
  import {fetchDynamicBlocks} from 'Utility/dynamicBlocks';
  import {setQuery} from 'Utility/query';
  import type {DynamicBlocksResponse} from 'Types/dynamicBlocks';

  export let companyId: number | null = null;
  export let dealId: number | null = null;
  export let view: string | undefined = undefined;

  let blocks: DynamicBlocksResponse = {};

  $: dynamicBlocksQuery = setQuery(
    ['dynamicBlocks', companyId, dealId, view],
    () => fetchDynamicBlocks({companyId, dealId, view}),
    {
      enabled: !!companyId || !!dealId,
      staleTime: 1000 * 60 * 5,
    }
  );

  $: if ($dynamicBlocksQuery.isSuccess && $dynamicBlocksQuery.data)
    blocks = $dynamicBlocksQuery.data;
</script>

{#if blocks && Object.keys(blocks).length > 0}
  <div class="flex flex-col gap-[var(--spacing-3)]">
    {#each Object.entries(blocks) as [key, data]}
      {#if BLOCK_REGISTRY[key]}
        {@const entry = BLOCK_REGISTRY[key]}
        {@const props = entry.mapProps(data, {companyId})}
        <svelte:component this={entry.component} {...props} />
      {/if}
    {/each}
  </div>
{/if}
