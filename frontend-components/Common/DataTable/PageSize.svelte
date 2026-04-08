<script lang="ts">
  import {createEventDispatcher} from 'svelte';

  const dispatch = createEventDispatcher();

  export let page = 0;
  export let pageSize = 10;
  export let pageSizes = [10, 20, 50];
  export let rowsCount = 0;
  const load = () => dispatch('load');

  let first = 1;
  let last = pageSize;

  // When a page size exceeds the final position in relation to
  // the page it must be moved to the previous page,
  // that means that the beginning and the end must be recalculated
  $: {
    first = pageSize * page + 1;
    if (first > rowsCount) {
      page = 0;
      first = 1;
      load();
    }
    last =
      pageSize * page + pageSize > rowsCount
        ? rowsCount
        : pageSize * page + pageSize;
  }
</script>

<div class="pagination">
  <div>
    Showing {first} to
    {last}
    of {rowsCount}
  </div>
  <div class="pad" />
  <div>
    Display:
    <select
      data-testid="table-component-page-size"
      bind:value={pageSize}
      class="page-size-box"
      on:change={() => load()}
    >
      {#each pageSizes as size}
        <option value={size}>{size}</option>
      {/each}
    </select>
    items
  </div>
</div>

<style lang="postcss">
  .pagination {
    display: flex;
    align-items: center;
  }
  .page-size-box {
    min-width: 4.5rem;
    min-height: 2.5rem;
    border-radius: 0.5rem;
    border-color: #d0d5dd;
    box-shadow: 0 0.065rem 0.125rem 0 #1018280d;
    background: #ffffff;
    padding: 0.45rem 1rem;
  }
  .pad {
    padding: 0.5rem;
    border-left: #d0d5dd 0.065rem solid;
    margin-left: 1rem;
    height: 2rem;
  }
</style>
