<script lang="ts">
  import {groupBy} from 'lodash';
  import {createEventDispatcher} from 'svelte';
  import {SelectorContainerType} from 'Types/shared/Selector';
  import {checkCategorySelection} from './shared';
  import type {SelectorContainerItem} from 'Types/shared/Selector';
  import {newStyleStore} from 'Store/newStyleStore';

  export let emptyText = '';
  export let enableFilter = false;
  export let isLoading = false;
  export let items: SelectorContainerItem[] = [];
  export let label = '';
  export let placeholder = '';
  export let type: SelectorContainerType;

  $: grouped = Object.entries(
    groupBy<SelectorContainerItem>(items, 'category')
  );
  $: isEmpty = !items.length;

  const generateTestId = () => {
    switch (type) {
      case SelectorContainerType.LEFT:
        return 'left-container';
      case SelectorContainerType.RIGHT:
        return 'right-container';
    }
  };

  const dispatch = createEventDispatcher();

  const dispatchClearEvent = () => {
    dispatch('clear');
  };

  const dispatchFilterEvent = (query: string) => {
    dispatch('filter', query);
  };

  const dispatchCategoryClickEvent = (category: string) => {
    dispatch('categoryClick', category);
  };

  const dispatchItemClickEvent = (item: SelectorContainerItem) => {
    dispatch('itemClick', item);
  };

  const handleCategoryClick = (category: string) => {
    dispatchClearEvent();
    dispatchCategoryClickEvent(category);
  };

  const handleItemClick = (item: SelectorContainerItem) => {
    dispatchClearEvent();
    dispatchItemClickEvent(item);
  };
</script>

<div class:outer-container={$newStyleStore} data-testid={generateTestId()}>
  <div class="field">
    <label for={`${generateTestId()}-filter`} class:new-style={$newStyleStore}>
      {label}
    </label>
    {#if enableFilter}
      <input
        id={`${generateTestId()}-filter`}
        {placeholder}
        data-testid={`${generateTestId()}-filter`}
        on:input={event => dispatchFilterEvent(event.currentTarget.value)}
      />
    {/if}
  </div>
  <div class="items-container" class:new-style={$newStyleStore}>
    {#if isLoading}
      <div
        class="loading-container"
        data-testid={`${generateTestId()}-loading-spinner`}
      >
        <span class="spinner-border" />
      </div>
    {:else if isEmpty}
      <p class:new-style={$newStyleStore}>
        {emptyText}
      </p>
    {:else}
      {#each grouped.sort() as [category, items]}
        {@const hasCategory = category && category !== 'null'}
        {#if hasCategory}
          <button
            class={`item is-category no-padding ${
              checkCategorySelection(category, items) ? 'is-selected' : ''
            }`}
            class:new-style={$newStyleStore}
            data-testid={`${generateTestId()}-${category}`}
            on:click={() => handleCategoryClick(category)}
          >
            <span class:new-style={$newStyleStore}>
              {category}
            </span>
          </button>
        {/if}
        {#each items as item (item.id)}
          <button
            class={`
              item is-item
              ${hasCategory ? '' : 'no-padding'}
              ${item.selected ? 'is-selected' : ''}
            `}
            class:new-style={$newStyleStore}
            data-testid={`${generateTestId()}-${category}-${item.id}`}
            on:click={() => handleItemClick(item)}
          >
            <span class:new-style={$newStyleStore}>
              {item.name}
            </span>
          </button>
        {/each}
      {/each}
    {/if}
  </div>
</div>

<style lang="postcss">
  .outer-container {
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .loading-container {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
  }

  .field {
    display: flex;
    flex-direction: column;

    & label {
      color: #344054;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.25;
      margin-bottom: 0;

      &.new-style {
        font-size: 1rem;
        line-height: 1.5;
      }
    }

    & input {
      background: #ffffff;
      border: 1px solid #d0d5dd;
      border-radius: 4px;
      box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
      color: #101828;
      font-size: 1rem;
      height: 2.5rem;
      line-height: 1.5;
      padding: 0.5rem 0.75rem;

      &::placeholder {
        color: #667085;
      }

      &:focus {
        border-color: #70dbd4;
        box-shadow:
          inset 0 1px 1px rgb(0 0 0 / 8%),
          0 0 0 0.2rem rgb(41 163 155 / 25%);
        outline: 0;
      }
    }

    & > * + * {
      margin-top: 0.375rem !important;
    }
  }

  .items-container {
    background: #ffffff;
    border: 1px solid #eaecf0;
    border-radius: 4px;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    margin-top: 0.5rem;
    overflow: auto;
    padding: 0.625rem 0;
    width: 100%;
    height: 16rem;

    &.new-style {
      border-radius: 8px;
      height: 100%;
      margin-top: 1rem;
      padding: 0.5rem 0;
    }
  }

  .item {
    background: transparent;
    border: 0;
    color: #101828;
    display: block;
    font-size: 1rem;
    line-height: 1.5;
    padding: 0;
    padding-left: 1rem;
    text-align: left;
    width: 100%;

    &:focus {
      box-shadow:
        inset 0 1px 1px rgb(0 0 0 / 8%),
        0 0 0 0.2rem rgb(41 163 155 / 25%);
      outline: 0;
    }

    &.is-category {
      font-weight: 600;

      &.new-style {
        color: #344054;
        font-size: 1rem;
        font-weight: 600;
        line-height: 1.5;
      }
    }

    &.is-item.new-style {
      color: #4c4c4c;
      font-size: 0.875rem;
      font-weight: 400;
      line-height: 1.42857;
      overflow: hidden;
      padding-right: 1.5rem;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    &.is-selected {
      background: #eaecf0;
    }

    &.no-padding {
      padding-left: 0;
    }

    & > span {
      padding: 0 0.875rem;

      &.new-style {
        padding: 0;
        padding-left: 1.5rem;
      }
    }

    &.new-style {
      padding: 0.5rem 0;
    }
  }

  p {
    color: #98a2b3;
    font-size: 1rem;
    line-height: 1.5;
    margin-bottom: 0;
    padding: 0 0.875rem;
    user-select: none;

    &.new-style {
      color: #667085;
      font-size: 0.875rem;
      font-weight: 400;
      line-height: 1.42857;
      padding: 0.5rem 1rem;
    }
  }
</style>
