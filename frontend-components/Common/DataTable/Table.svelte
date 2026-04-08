<script context="module" lang="ts">
  import Pagination, {
    setLabels as _setPaginationLabels,
  } from './Pagination.svelte';
  import Row from './Row.svelte';
  import Search, {setLabels as _setSearchLabels} from './Search.svelte';
  import Sort, {setLabels as _setSortLabels} from './Sort.svelte';
  export {Pagination, Row, Search, Sort};

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let globalLabels: any;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export function setTableLabels(labels: any) {
    globalLabels = labels;
  }

  export const setPaginationLabels = _setPaginationLabels;
  export const setSearchLabels = _setSearchLabels;
  export const setSortLabels = _setSortLabels;
</script>

<script lang="ts">
  import {createEventDispatcher, setContext} from 'svelte';
  import type {Sorting} from 'Store/common/tablesStore';
  import {newStyleStore} from 'Store/newStyleStore';
  const dispatch = createEventDispatcher();

  export let visible: boolean = true;
  export let footer: boolean = true;
  export let loading: boolean = false;
  export let page: number = 0;
  export let pageIndex: number = 0;
  export let pageSize: number = 10;
  export const responsive: boolean = true;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let rows: any;
  export let serverSide: boolean = false;
  export let labels = {
    empty: 'No records available',
    loading: 'Loading data',
    ...globalLabels,
  };
  export let searchLabel: string = 'Search';
  export let serverSideSearch: boolean = false;
  export let hidePagination: boolean = false;

  $: filteredRows = rows || [];
  $: visibleRows = filteredRows.slice(pageIndex, pageIndex + pageSize) || [];

  $: {
    if (
      page > 0 &&
      filteredRows.slice(pageIndex, pageIndex + pageSize).length === 0
    ) {
      page = page - 1;
      pageIndex = pageIndex - pageSize;
    }
  }

  setContext('state', {
    getState: () => ({
      page,
      pageIndex,
      pageSize,
      rows,
      filteredRows,
    }),
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setPage: (_page: any, _pageIndex: any) => {
      page = _page;
      pageIndex = _pageIndex;
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    setRows: (_rows: any) => (filteredRows = _rows),
  });

  const onPageChange = (event: Sorting) => {
    dispatch('pageChange', event.detail);
  };

  const onSearch = (event: Sorting) => {
    dispatch('search', event.detail);
  };

  const pageSizes: number[] = [10, 20, 50];
</script>

{#if visible}
  <slot name="top">
    <div
      class="slot-top"
      class:new-slot-top={$newStyleStore}
      style={$newStyleStore ? 'margin-bottom: 1.5rem;' : ''}
    >
      <slot name="buttons" />
      <svelte:component
        this={Search}
        on:search={onSearch}
        labels={{placeholder: searchLabel}}
        serverSide={serverSideSearch}
      />
      {#if $newStyleStore && !hidePagination}
        <svelte:component
          this={Pagination}
          {page}
          pageSize={50}
          {serverSide}
          count={filteredRows.length - 1}
          on:pageChange={onPageChange}
        />
      {/if}
    </div>
  </slot>
{/if}

<div class="table-container" class:new-container={$newStyleStore}>
  <table
    class={`table responsive ${$$props.class}`}
    class:responsive={!$newStyleStore}
    class:new-table-layout={$newStyleStore}
    data-testid="table"
  >
    <slot name="head" />
    {#if loading}
      <tbody>
        <tr>
          <td class="center" colspan="100">
            <div class="loading-container">
              <span class="spinner-border" />
              <span>
                {@html labels.loading}
              </span>
            </div>
          </td>
        </tr>
      </tbody>
    {:else if visibleRows.length === 0}
      <tbody>
        <tr>
          <td class="center" colspan="100">
            <span>
              {@html labels.empty}
            </span>
          </td>
        </tr>
      </tbody>
    {:else}
      <slot rows={visibleRows} />
    {/if}
    <slot name="foot" />
  </table>
</div>
<!-- Table footer/pagination -->
{#if footer && !$newStyleStore}
  <slot name="bottom">
    <div class="slot-bottom">
      <div class="pagination">
        <div>
          Showing {pageIndex + 1} to {pageIndex + pageSize > filteredRows.length
            ? filteredRows.length
            : pageIndex + pageSize} of {filteredRows.length}
        </div>
        <div class="pad" />
        <div>
          Display:
          <select
            data-testid="table-component-page-size"
            bind:value={pageSize}
            class="page-size-box"
          >
            {#each pageSizes as size}
              <option value={size}>{size}</option>
            {/each}
          </select>
          items
        </div>
      </div>
      <svelte:component
        this={Pagination}
        {page}
        {pageSize}
        {serverSide}
        count={filteredRows.length - 1}
        on:pageChange={onPageChange}
      />
    </div>
  </slot>
{/if}

<style>
  ::-webkit-scrollbar {
    -webkit-appearance: none;
    width: 0.75rem;
    height: 0.75rem;
  }

  ::-webkit-scrollbar-thumb {
    border-radius: 999px;
    background-color: #3f435024;
    border: 2px solid #ffffff;
  }

  .loading-container {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
  }

  .loading-container > .spinner-border {
    width: 1rem;
    height: 1rem;
    margin-right: 0.5rem;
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

  .slot-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border: 0.065rem solid #eaecf0;
    border-radius: 0 0 0.25rem 0.25rem;
    padding: 0.75rem 1.5rem 1rem;
    box-shadow:
      0 0.065rem 0.185rem rgb(16 24 40 / 10%),
      0px 0.065rem 0.125rem rgb(16 24 40 / 6%);
    background: #ffffff;
    border-top: none;
  }

  @media screen and (max-width: 1050px) {
    .slot-bottom {
      flex-direction: column;
    }
  }

  .pagination {
    display: flex;
    align-items: center;
  }

  .table-container {
    position: relative;
    overflow: auto;
    border: 1px solid #eaecf0;
    border-radius: 0.25rem;
  }

  .new-container {
    border: 1px solid var(--Gray-blue-100, #eaecf5);
    border-radius: 0.5rem;
    max-height: calc(100% - 4.4rem);
  }

  .table {
    -moz-border-radius: 0.25rem;
    -webkit-border-radius: 0.25rem;
    border-radius: 0.25rem;
    width: 100%;
    border-collapse: separate;
    margin-bottom: 0;
    border-spacing: 0;
  }

  .table :global(th) {
    position: relative;
    background: #f9fafb;
    font-size: 0.75rem;
    line-height: 1.125rem;
    color: #667085;
    padding: 0.815rem 1rem 0.815rem 1.5rem;
    border-bottom: none !important;
    border-top: none;
    text-align: left;
  }

  .table :global(td) {
    border-top: 0.065rem solid #eaecf0;
    color: #667085;
    font-size: 0.875rem;
    vertical-align: middle;
  }

  .table :global(td:first-child),
  .table :global(th:first-child) {
    border-left: none;
  }
  .table :global(th:first-child) {
    -moz-border-radius: 0.25rem 0 0 0;
    -webkit-border-radius: 0.25rem 0 0 0;
    border-radius: 0.25rem 0 0 0;
  }
  .table :global(th:last-child) {
    -moz-border-radius: 0 0.25rem 0 0;
    -webkit-border-radius: 0 0.25rem 0 0;
    border-radius: 0 0.25rem 0 0;
  }
  .table :global(th:only-child) {
    -moz-border-radius: 0.25rem 0.25rem 0 0;
    -webkit-border-radius: 0.25rem 0.25rem 0 0;
    border-radius: 0.25rem 0.25rem 0 0;
  }
  .table :global(tr:last-child td:first-child) {
    -moz-border-radius: 0;
    -webkit-border-radius: 0;
    border-radius: 0;
  }
  .table :global(tr:last-child td:last-child) {
    -moz-border-radius: 0;
    -webkit-border-radius: 0;
    border-radius: 0;
  }

  .center {
    text-align: center;
    font-style: italic;
  }

  .center > span {
    padding: 0.65rem 0.65rem;
    float: left;
    width: 100%;
  }

  .slot-top {
    display: flex;
    justify-content: space-between;
    flex-direction: row;
  }

  @media screen and (max-width: 767px) {
    table.responsive {
      border: 0;
    }

    table.responsive :global(thead) {
      border: none;
      clip: rect(0 0 0 0);
      height: 1px;
      margin: -1px;
      overflow: hidden;
      padding: 0;
      position: absolute;
      width: 1px;
    }

    table.responsive :global(tr) {
      border-bottom: 2px solid #ddd;
      display: block;
      padding-bottom: 0.3em;
      margin-bottom: 0.3em;
    }

    table.responsive :global(td) {
      border-bottom: 1px solid #ddd;
      display: block;
      font-size: 0.8em;
      text-align: right;
    }

    table.responsive :global(td::before) {
      content: attr(data-label);
      float: left;
      font-weight: bold;
    }

    table.responsive :global(td[data-label-normal]::before) {
      font-weight: normal;
    }

    table.responsive :global(td[data-label-upper]::before) {
      text-transform: uppercase;
    }

    table.responsive :global(td:last-child) {
      border-bottom: 0;
    }
  }

  .new-table-layout {
    flex-direction: column;
    align-items: flex-start;
    flex: 1 0 0;
    align-self: stretch;
    box-shadow: 0 0 0 0;
  }
  .new-table-layout :global(thead) {
    position: sticky;
    top: 0;
    z-index: 2;
  }

  .new-table-layout :global(th) {
    background: #f5f8fd;
    color: #60728e;
    font-style: normal;
    font-weight: 500;
  }

  .new-table-layout :global(td) {
    color: #75859e;
    font-size: 0.75rem;
    font-style: normal;
    font-weight: 500;
  }
</style>
