<script context="module" lang="ts">
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let globalLabels: any;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export function setLabels(labels: any) {
    globalLabels = labels;
  }
</script>

<script lang="ts">
  import {createEventDispatcher, getContext} from 'svelte';
  import type {Context, Details, GetState} from './utility';
  import {debounce} from 'lodash';
  import {newStyleStore} from 'Store/newStyleStore';

  const dispatch = createEventDispatcher();
  const stateContext: Context = getContext('state');

  export let filter = (row: unknown[], text: string) => {
    text = text.toLowerCase();
    for (const i in row) {
      if (row[i]?.toString().toLowerCase().indexOf(text) > -1) {
        return true;
      }
    }
    return false;
  };
  export let index: number = -1;
  export let text: string = '';

  export let labels = {
    placeholder: 'Search',
    ...globalLabels,
  };

  export let serverSide: boolean = false;

  const onSearch = async (event: Event) => {
    const state: GetState = stateContext.getState();
    const detail: Details = {
      originalEvent: event,
      filter,
      index,
      text,
      page: state.page,
      pageIndex: state.pageIndex,
      pageSize: state.pageSize,
      rows: state.filteredRows,
    };
    dispatch('search', detail);

    if (detail.preventDefault !== true && !serverSide) {
      if (detail.text.length === 0) {
        stateContext.setRows(state.rows);
      } else {
        stateContext.setRows(
          detail.rows.filter(r => detail.filter(r, detail.text))
        );
      }
      stateContext.setPage(0, 0);
    } else {
      stateContext.setRows(detail.rows);
    }
  };
</script>

<div
  class="search"
  class:new-style-search={$newStyleStore}
  data-testid="table-component-search-container"
>
  <input
    class:new-style-input={$newStyleStore}
    class="search-input"
    type="search"
    title={labels.placeholder}
    placeholder={labels.placeholder}
    bind:value={text}
    on:input={debounce(onSearch, 500)}
    data-testid="table-component-search"
  />
</div>

<style lang="postcss">
  .search {
    width: 100%;
    max-width: 20rem;
    float: right;
    padding-right: 1rem;
  }

  .new-style-search {
    max-width: 14rem;
  }

  .search-input {
    width: 100%;
    border: 1px solid #ccc;
    border-radius: 0.2rem;
    margin: 1rem;
    padding: 0.5rem 0.25rem 0.5rem 2.5rem;
    background: transparent
      url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' stroke='gray' stroke-width='1.66667' stroke-linecap='round' stroke-linejoin='round' fill='none' width='16' height='16' class='bi bi-search' viewBox='0 0 16 16'%3E%3Cpath d='M14 14L10.0001 10M11.3333 6.66667C11.3333 9.244 9.244 11.3333 6.66667 11.3333C4.08934 11.3333 2 9.244 2 6.66667C2 4.08934 4.08934 2 6.66667 2C9.244 2 11.3333 4.08934 11.3333 6.66667Z'%3E%3C/path%3E%3C/svg%3E")
      no-repeat 13px center;
    transition: all 0.3s ease;

    &:focus {
      border-color: var(--primary);
      outline: none;
    }
  }

  [type='search']::-webkit-search-cancel-button {
    padding-right: 0.5rem;
  }

  .new-style-input {
    height: 2.25rem;
    border-radius: 999px;
    margin: 0;
    border: 1px solid var(--Gray-300, #d0d5dd);
  }
</style>
