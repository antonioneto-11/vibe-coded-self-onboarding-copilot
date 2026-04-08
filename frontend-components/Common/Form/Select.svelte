<!--
  @component Select.svelte
  @deprecated Use SelectInput.svelte instead from application/app/frontend/Catalyst/components/SelectInput/SelectInput.svelte
-->
<script lang="ts">
  import {getContext, onMount, createEventDispatcher} from 'svelte';
  import debounce from 'Utility/debounce';
  import ArrowDown from 'Components/Common/icons/ArrowDown.svelte';
  import {ApiTarget} from 'Types/api';
  import api from 'Utility/api';
  import type {GetContextForm} from 'Types/event';
  import {newStyleStore} from 'Store/newStyleStore';
  import {editingFormStore} from 'Store/companiesStore';
  import {sveltekitContext} from 'Store/sveltekit/store';
  import {Input} from 'flowbite-svelte';

  export let displaySeparators: boolean = false;
  export let displayItemSeparators: boolean = true;

  export let name: string = '';
  export let label: string = '';
  export let helpText: string = '';
  export let placeholder: string = '';
  export let prependIcon: string = '';
  export let required: boolean = false;
  export let disabled: boolean = false;
  export let emitChange: boolean = false;
  export let isLoading: boolean = false;
  export let defaultFirst: boolean = false;
  export let debounceDuration: number = 0;
  export let includeBlank: boolean = false;
  export let prompt: string = 'Select...';
  export let newLayout: boolean = false;
  export let inserted: boolean = false;

  export let value: string = undefined;
  export let selectedLabel: string = undefined;
  export let labelField: string = undefined;
  export let valueField: string = undefined;
  export let descriptionField: string = undefined;
  export let groupField: string = undefined;
  export let logoField: string = undefined;
  export let disabledField: string = 'disabled';
  export let disabledReasonField: string = 'disabledReason';
  export let isSelectRequired: boolean = false;
  export let prefix: boolean = false;

  export let searchable: boolean = false;

  export let searchUrl: string = undefined;

  export let items: Array<string | object> = [];
  let filteredItems: Array<string | object> = items;

  $: {
    filteredItems = selectedLabel && searchable ? filterItems(items) : items;
  }

  const dispatch = createEventDispatcher();

  let isOpen: boolean = false;
  const uniqueId: string = 'select-' + Math.floor(Math.random() * 1000);

  const toggleContent = (state: boolean): void => {
    if (isLoading || disabled || isOpen === state) return;

    if (!selectedLabel || (!state && !value)) {
      value = '';
      selectedLabel = '';
      filteredItems = items;
    }

    onChange(name, value);

    isOpen = state;
  };

  const selectItem = (item: string | object): void => {
    if (isObject(item)) {
      value = item[valueField];
      selectedLabel = item[labelField];
    } else {
      value = selectedLabel = item as string;
    }

    if (emitChange) {
      dispatch('change', {name, selectedLabel, value, item});
    }

    onChange(name, value);

    toggleContent(false);
  };

  const filterItems = (
    itemsToFilter: Array<string | object>
  ): Array<string | object> => {
    return itemsToFilter.filter((item: string | object) => {
      if (isObject(item)) {
        return item[labelField]
          .toLowerCase()
          .includes(selectedLabel.toLowerCase());
      }

      return (item as string)
        .toLowerCase()
        .includes(selectedLabel.toLowerCase());
    });
  };

  const remoteFilter = async (
    searchUrl: string
  ): Promise<Array<string | object>> => {
    isLoading = true;

    const response = await api.get(ApiTarget.V1, searchUrl);
    const responseJson = await response.json();

    isLoading = false;

    return filterItems(responseJson);
  };

  const search = async (): Promise<void> => {
    if (!selectedLabel || !searchable) {
      filteredItems = items;
      return;
    }

    if (searchUrl) {
      filteredItems = await remoteFilter(searchUrl);
    } else {
      filteredItems = filterItems(items);
    }
  };

  const onDocumentClick = (event: Event): void => {
    if (
      !event
        .composedPath()
        .some(
          (path: Element) => path.classList && path.classList.contains(uniqueId)
        ) &&
      isOpen
    ) {
      toggleContent(false);
    }
  };

  const isObject = (value: string | object | unknown): boolean => {
    return typeof value === 'object' && value !== null;
  };

  const onClickItem = (item: string | object | null) => {
    if (isObject(item) && item[disabledField]) return;

    selectItem(item);
    editingFormStore.set(true);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'Tab') {
      toggleContent(false);
    }
  };

  onMount(() => {
    if (defaultFirst) {
      const firstItem = items[0];

      if (isObject(firstItem)) {
        value = firstItem[valueField];
        selectedLabel = firstItem[labelField];
      } else {
        value = selectedLabel = firstItem as string;
      }
    }
  });

  const showSeparator = (i: number, item: string | object) => {
    if (isObject(item)) {
      return (
        groupField &&
        i > 0 &&
        filteredItems[i - 1][groupField] !== item[groupField]
      );
    } else {
      return false;
    }
  };
  const {errors, onChange} = getContext('form') as GetContextForm;
</script>

<div class="form-group flex-grow-1" class:inserted>
  {#if label}
    <label for={name} class={$$props.labelClass}>{label}</label>
  {/if}

  <div class={`select-wrapper ${uniqueId}`} class:newLayout>
    {#if prependIcon}
      <div class="prepend">
        <i class={prependIcon} />
      </div>
    {/if}

    <div class="select" class:prefix>
      {#if isSelectRequired}
        <input class="hidden-required" required {name} bind:value />
      {:else}
        <input {name} type="hidden" bind:value />
      {/if}

      {#if $sveltekitContext}
        <Input
          {name}
          {placeholder}
          size="md"
          bind:value={selectedLabel}
          on:focus={() => toggleContent(true)}
          on:change={() => onChange(name, value)}
          on:click={() => toggleContent(true)}
          on:keydown={onKeyDown}
          on:focusout
          class="focus:ring-green-400 focus:border-green-400 focus:ring-1 focus:border-1 hover:bg-green-50"
        />
      {:else}
        <input
          type="text"
          id={name}
          bind:value={selectedLabel}
          placeholder={isLoading ? 'Please wait...' : placeholder}
          {required}
          {disabled}
          autocomplete="off"
          class={`form-control select-input text-truncate ${$$props.class}`}
          class:is-invalid={$errors?.[name]?.error}
          class:newLayout={$$props.newLayout}
          class:sveltekit-layout={$sveltekitContext}
          class:new-disabled={$newStyleStore && disabled}
          class:prefix
          on:focus={() => toggleContent(true)}
          on:change={() => onChange(name, value)}
          on:click={() => toggleContent(true)}
          on:keydown={onKeyDown}
          on:focusout
          readonly={!searchable}
          use:debounce={{
            value: selectedLabel,
            function: search,
            duration: debounceDuration,
          }}
          data-testid="select-{name}"
        />
      {/if}

      {#if isOpen}
        <div
          class="select-options themed-select-options"
          data-testid="select-options"
        >
          {#if $$slots.header}
            <div class="select-item header">
              <slot name="header" />
            </div>
          {/if}

          {#if filteredItems.length < 1}
            {#if $$slots.noResult}
              <div class="select-item no-result">
                <slot name="noResult" />
              </div>
            {:else}
              <div
                class="select-item no-result font-italic text-light text-center"
              >
                {#if isLoading}
                  Loading...
                {:else}
                  No results found...
                {/if}
              </div>
            {/if}
          {/if}

          {#if includeBlank}
            <div class="select-item blank" on:click={() => onClickItem(null)}>
              {prompt}
            </div>
          {/if}

          {#each filteredItems as item, i}
            {#if isObject(item)}
              {#if showSeparator(i, item)}
                <div
                  class="select-item select-item-separator select-item-separator-item"
                  data-testid="item-separator"
                />
              {/if}
              <div
                class="select-item"
                class:select-item-separator={displayItemSeparators}
                class:selected={selectedLabel === item[labelField]}
                class:disabled={item[disabledField]}
                on:click={() => onClickItem(item)}
                data-testid={`select-item-${i}`}
              >
                {#if logoField && item[logoField]}
                  <img
                    class="logo"
                    src={item[logoField]}
                    alt="logo"
                    data-testid="logo"
                  />
                {/if}
                {item[labelField]}
                {#if descriptionField && item[descriptionField]}
                  <span data-testid="description">{item[descriptionField]}</span
                  >
                {/if}

                {#if item[disabledField]}
                  <p class="disabled-reason">{item[disabledReasonField]}</p>
                {/if}
              </div>
            {:else}
              <div
                class="select-item"
                class:selected={selectedLabel === item}
                class:sveltekit-layout={$sveltekitContext}
                on:click={() => onClickItem(item)}
                data-testid={`select-item-${i}`}
              >
                {item}
              </div>
            {/if}
          {/each}
          {#if displaySeparators}
            <div
              class="select-item select-item-separator select-item-separator-item"
              data-testid="item-separator"
            />
          {/if}
          <slot name="extra-item" clickCallback={() => toggleContent(false)} />
        </div>
      {/if}
    </div>

    {#if isLoading}
      <div class="append disabled">
        <span
          class="spinner-border spinner-border-sm"
          role="status"
          aria-hidden="true"
        />
        <span class="sr-only">Loading...</span>
      </div>
    {:else}
      <div
        class="append"
        class:sveltekit-layout={$sveltekitContext}
        on:click={() => toggleContent(!isOpen)}
        class:disabled
        class:is-invalid={$errors?.[name]?.error}
      >
        <div class:open={isOpen} data-testid="append-arrow-icon">
          <ArrowDown />
        </div>
      </div>
    {/if}
  </div>

  <div class="text-danger" data-testid="error-message">
    {#if $errors?.[name]?.fullErrorMessage}
      <small>{$errors?.[name]?.fullErrorMessage}</small>
    {/if}
  </div>

  {#if helpText}
    <small class="form-text text-muted mt-2" data-testid="help-text">
      {helpText}
    </small>
  {/if}
</div>

<svelte:window on:click={onDocumentClick} />

<style lang="postcss">
  .prefix {
    width: 3rem !important;
  }

  .new-disabled {
    color: var(--Gray-500, #667085);
  }

  .select-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;
  }

  .select {
    display: block;
    width: 100%;
  }

  .prepend,
  .append {
    box-sizing: border-box;
    padding: 1rem;
    font-weight: 400;
    text-align: center;
    white-space: nowrap;
    border: 1px solid #b6b2af;

    &.sveltekit-layout {
      display: none;
    }
  }

  .prepend {
    background: #e7e5e4;
    color: #353331;
    border-top-left-radius: 0.25rem;
    border-bottom-left-radius: 0.25rem;
  }

  .append {
    border-left: 0px;
    border-top-right-radius: 0.25rem;
    border-bottom-right-radius: 0.25rem;
    cursor: pointer;
    transition:
      border-color 0.15s ease-in-out,
      box-shadow 0.15s ease-in-out;

    & :global(svg) {
      transition-duration: 0.25s;
      transition-property: transform;
    }

    & .open :global(svg) {
      transform: rotate(180deg);
    }

    & :global(path) {
      stroke: #98a2b3;
    }
  }

  .append.is-invalid {
    border-color: #cc5c33;
  }

  .append.disabled {
    cursor: default;
    background: #e7e5e4;
  }

  .select-wrapper .select:not(:last-child) > .select-input {
    border-right: 0;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }

  .select-wrapper .select:not(:first-child) > .select-input {
    border-left: 0;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }

  .select-options {
    position: absolute;
    left: 0;
    overflow-y: auto;
    overflow-x: hidden;
    background: #fff;
    width: 100%;
    height: auto;
    margin-top: 2px;
    border-radius: 0.25rem;
    padding: 0.5rem 0rem;
    border: 1px solid #b6b2af;
    box-shadow: 0px 5px 8px #b6b2af;
    z-index: 1040;
    max-height: 18rem;
  }

  .select-item.blank {
    color: #adb5bd;
  }

  .select-item {
    padding: 0.6rem 1rem;
    cursor: pointer;
    width: 100%;
  }

  .select-item-separator {
    border-bottom: 0.1rem solid #ced4da;
    margin-bottom: 0.6rem;
  }

  .select-item-separator-item {
    pointer-events: none;
    padding: 0;
  }
  .select-item.selected,
  .select-item.selected:hover {
    background: var(--primary);
    color: #fff;

    &.sveltekit-layout {
      background: #29a197;
    }
  }

  .select-item.header {
    cursor: default;
    padding: 1rem;
  }

  .select-item.no-result {
    cursor: default;
  }
  .select-wrapper .select-options .select-item.disabled:hover,
  .select-item.disabled {
    color: #000000;
    cursor: not-allowed;
    background: #aeaeae;
    font-weight: normal;
  }
  .select-item.disabled .disabled-reason {
    margin: 0;
    color: #333333;
    font-size: 0.75rem;
  }
  .select-item.header:hover,
  .select-item.no-result:hover {
    background: inherit;
  }

  .select-item:hover {
    background: #f7f7f7;
  }

  .select-item:last-child {
    border-bottom: 0px;
  }

  .select-input[readonly] {
    background: inherit;
    cursor: pointer;
  }

  .newLayout {
    & input {
      box-sizing: border-box;
      padding: 0.625rem 0.875rem;
      gap: 0.5rem;
      height: 2.75rem;
      background: #ffffff;
      border: 1px solid #d0d5dd;
      box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
      border-radius: 0.25rem;
      flex: none;
      order: 1;
      align-self: stretch;
      flex-grow: 0;
    }

    & .append {
      background: #ffffff;
      box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
      height: 2.75rem;
      border-color: #d0d5dd !important;
    }

    & .prepared {
      color: #667085 !important;
    }

    & .select-input[disabled] {
      background: #f9fafb;
      border-right: 1px solid #d0d5dd;
      border-top-right-radius: 0.25rem !important;
      border-bottom-right-radius: 0.25rem !important;
    }

    & .append.disabled {
      display: none;
    }
  }

  .inserted {
    margin-bottom: 0;
    width: 7rem;
    display: flex;

    & .append {
      border: 0px;
    }

    & .form-control {
      border: 0px;
      box-shadow: none;
    }

    & .select-options {
      min-width: 7rem;
    }

    & .select-input {
      padding-right: 0px;
    }
  }

  .hidden-required {
    width: 0;
    height: 0 !important;
    padding: 0 !important;
    position: absolute;
    opacity: 0;
    bottom: 0;
  }

  .logo {
    width: 1.2rem;
    height: 1.2rem;
  }
</style>
