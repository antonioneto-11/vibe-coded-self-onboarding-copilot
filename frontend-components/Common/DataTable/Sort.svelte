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
  import {currentSorting} from 'Components/Common/DataTable/utility';

  const dispatch = createEventDispatcher();
  const stateContext: Context = getContext('state');

  export let dir: string = 'none';
  export let key: string | number;
  export let labels = {
    asc: {title: 'Ascending', html: '&#8593;'},
    desc: {title: 'Descending', html: '&#8595;'},
    unsorted: {title: 'Unsorted', html: '&#8645;'},
    ...globalLabels,
  };

  const onClick = (event: Event) => {
    const state: GetState = stateContext.getState();

    const detail: Details = {
      originalEvent: event,
      key,
      dir: dir !== 'desc' ? 'desc' : 'asc',
      rows: state.filteredRows,
    };

    dispatch('sort', detail);

    if (detail.preventDefault !== true) {
      dir = detail.dir;
    }

    stateContext.setRows(detail.rows);
    currentSorting.set(key.toString());
  };
</script>

<span
  class="sort"
  data-testId="sort"
  on:click={onClick}
  on:keydown={onClick}
  tabindex="0"
  role="button"
>
  {#if $currentSorting !== key.toString()}
    <span title={labels.unsorted.title}>
      {@html labels.unsorted.html}
    </span>
  {:else if dir === 'asc'}
    <span title={labels.asc.title}>
      {@html labels.asc.html}
    </span>
  {:else if dir === 'desc'}
    <span title={labels.desc.title}>
      {@html labels.desc.html}
    </span>
  {:else}
    <span title={labels.unsorted.title}>
      {@html labels.unsorted.html}
    </span>
  {/if}
</span>

<style>
  .sort {
    right: 0;
    cursor: pointer;
    position: absolute;
    padding: 0 0.25em;
    color: #999;
  }
</style>
