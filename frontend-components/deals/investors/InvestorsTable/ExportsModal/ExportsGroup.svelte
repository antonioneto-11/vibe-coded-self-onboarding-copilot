<script lang="ts">
  import type {GroupedExport} from 'Utility/deals/investors/exports';
  import ExportItem from './ExportItem.svelte';

  export let group: GroupedExport;

  $: isLastItem = (index: number) => index === group.exports.length - 1;
</script>

<div class="exports-group">
  <div class="group-header">
    {group.related.title}
  </div>

  <div class="exports-items">
    {#each group.exports as exportItem, index (exportItem.id)}
      <ExportItem {exportItem} />
      {#if !isLastItem(index)}
        <div class="divider" />
      {/if}
    {/each}
  </div>
</div>

<style>
  .exports-group {
    border-radius: 1rem;
    border: 0.1rem solid #eaecf0;
    display: flex;
    flex-direction: column;
    padding: 1.5rem;
  }

  .group-header {
    font-size: 1rem;
    line-height: 1.5rem;
    font-weight: 600;
    color: #354764;
    margin-bottom: 0.5rem;
  }

  .exports-items {
    display: flex;
    flex-direction: column;
  }

  .divider {
    width: 100%;
    border-top: 1px solid #eaecf0;
    margin: 0.75rem 0;
  }
</style>
