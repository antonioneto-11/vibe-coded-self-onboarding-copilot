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
  import {onMount} from 'svelte';
  import Arrow from './Arrow.svelte';
  import type {
    Context,
    Details,
    PaginationLabels,
  } from 'Components/Common/DataTable/utility';
  import {newStyleStore} from 'Store/newStyleStore';

  const dispatch = createEventDispatcher();
  const stateContext: Context = getContext('state');
  const defaultDesktopLabels: PaginationLabels = {
    next: 'Next',
    previous: 'Previous',
  };
  const defaultMobileLabels: PaginationLabels = {
    next: '',
    previous: '',
  };

  export let buttons: number[] = [-2, -1, 0, 1, 2];
  export let count: number;
  export let page: number = 0;
  export let pageSize: number;
  export let serverSide: boolean = false;
  export let labels = {
    ...defaultDesktopLabels,
    ...globalLabels,
  };

  const onResize = () => {
    if (window.innerWidth < 1050) {
      labels = {
        ...defaultMobileLabels,
        ...globalLabels,
      };
    } else {
      labels = {
        ...defaultDesktopLabels,
        ...globalLabels,
      };
    }
  };

  $: pageCount = Math.floor(count / pageSize);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onChange = (event: any, page: any) => {
    if (page < 0 || page > pageCount) {
      return;
    }

    const state = stateContext.getState();
    const detail: Details = {
      originalEvent: event,
      page,
      pageIndex: serverSide ? 0 : page * state.pageSize,
      pageSize: state.pageSize,
    };
    dispatch('pageChange', detail);

    if (detail.preventDefault !== true) {
      stateContext.setPage(detail.page, detail.pageIndex);
    }
  };

  const showExtraStep = (button: number) => {
    return (button === -2 && page !== pageCount) || (button === 2 && page !== 0)
      ? false
      : true;
  };

  onMount(() => {
    onResize();
  });
</script>

<svelte:window on:resize={onResize} />
<ul data-testId="pagination" class={$newStyleStore ? '' : 'ul-margin'}>
  <li>
    <button
      class={$newStyleStore ? 'previous-button-new-style' : 'previous-button'}
      type="button"
      on:click={e => onChange(e, page - 1)}
    >
      <span><Arrow direction="left" /></span>
      {#if !$newStyleStore}
        <span>{labels.previous}</span>
      {/if}
    </button>
  </li>
  <li>
    <button
      class:active={page === 0}
      class:new-active={$newStyleStore && page === 0}
      type="button"
      on:click={e => onChange(e, 0)}
    >
      1
    </button>
  </li>
  {#if page - 2 > 0}
    <li>
      <button type="button"> ... </button>
    </li>
  {/if}
  {#each buttons as button}
    {#if showExtraStep(button) && page + button > 0 && page + button < pageCount}
      <li>
        <button
          class:active={page === page + button}
          class:new-active={$newStyleStore && page === page + button}
          type="button"
          on:click={e => onChange(e, page + button)}
        >
          {page + button + 1}
        </button>
      </li>
    {/if}
  {/each}
  {#if page + 2 < pageCount}
    <li>
      <button type="button"> ... </button>
    </li>
  {/if}
  {#if pageCount > 0}
    <li>
      <button
        class:active={page === pageCount}
        class:new-active={$newStyleStore && page === pageCount}
        type="button"
        on:click={e => onChange(e, pageCount)}
      >
        {pageCount + 1}
      </button>
    </li>
  {/if}
  <li>
    <button
      class={$newStyleStore ? 'next-button-new-style' : 'next-button'}
      type="button"
      data-testid="next-page-button"
      on:click={e => onChange(e, page + 1)}
    >
      {#if !$newStyleStore}
        <span>{labels.next}</span>
      {/if}
      <span><Arrow direction="right" /></span>
    </button>
  </li>
</ul>

<style lang="scss">
  .active {
    background-color: #f5f5f5;
  }

  .new-active {
    background-color: #f9fafb;
  }

  ul {
    float: right;
    list-style: none;
    margin-bottom: 0;
    display: flex;
  }

  .ul-margin {
    margin-top: 1rem;
  }

  li {
    float: left;
  }

  button {
    background: transparent;
    border: 1px solid var(--Gray-blue-100, #eaecf5);
    border-right: 0;
    padding: 0.3rem 0.75rem;
    float: left;
    cursor: pointer;
    height: 2.25rem;
    color: var(--Gray-800, #1d2939);
    font-size: 0.7rem;

    &:focus {
      outline: none;
    }
  }

  .next-button {
    border-right: 1px solid var(--Gray-blue-100, #eaecf5);
    border-radius: 0 0.25rem 0.25rem 0;
    & span {
      padding-left: 0.25rem;
    }
  }

  .previous-button {
    border-radius: 0.25rem 0 0 0.25rem;

    & span {
      padding-right: 0.25rem;
    }
  }

  .previous-button-new-style {
    border-radius: 2.5rem 0 0 2.5rem;
  }

  .next-button-new-style {
    border-right: 1px solid var(--Gray-blue-100, #eaecf5);
    border-radius: 0 2.5rem 2.5rem 0;
  }

  @media screen and (max-width: 1050px) {
    ul {
      margin-left: -2.5rem;
    }
    .previous-button {
      padding-left: 0.25;
      & div {
        padding: 0;
      }

      & span {
        padding: 0;
      }
    }

    .next-button {
      padding-left: 0.25;
      & div {
        padding: 0;
      }

      & span {
        padding: 0;
      }
    }
  }
</style>
