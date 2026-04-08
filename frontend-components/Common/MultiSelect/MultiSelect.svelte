<script lang="ts">
  import type {SelectOption} from 'Store/common/tablesStore';
  import {onMount, createEventDispatcher} from 'svelte';
  import {fly} from 'svelte/transition';
  import TextInput from 'Catalyst/components/TextInput/TextInput.svelte';
  import {sveltekitContext} from 'Store/sveltekit/store';

  export let values: Array<string> = [];
  export let selectName: string;
  export let selectedOptions: Array<SelectOption> = [];
  export let splitContent: boolean = false;
  export let placeholder: string = 'Search members and tags';
  export let newLayout: boolean = false;
  export let isLoading: boolean = false;
  export let selectId: string = '';
  export let inputValue: string = '';
  export let options: Array<SelectOption> = [];

  const dispatch = createEventDispatcher();

  let showOptions: boolean = false;
  let firstMount: boolean = true;

  onMount(() => {
    isLoading = true;
    if (options.length === 0) {
      const multipleSelect = document.querySelector(
        `.js-multiple-select-${selectId}`
      );
      multipleSelect.querySelectorAll('option').forEach(option => {
        options = [...options, {value: option.value, name: option.textContent}];
      });
    }
    firstMount = false;
    isLoading = false;
  });

  $: if (!firstMount) values = selectedOptions.map(option => option.value);
  $: filtered = options.filter(option =>
    inputValue
      ? option.name.toLowerCase().includes(inputValue.toLowerCase())
      : option
  );

  const add = (item: SelectOption) => {
    isLoading = true;
    selectedOptions = [...selectedOptions, item];
    dispatch('add', {item});
    isLoading = false;
  };

  const remove = (value: string) => {
    isLoading = true;
    const removedElement = selectedOptions.filter(
      item => item.value === value
    )[0];
    selectedOptions = selectedOptions.filter(item => item.value !== value);
    options = [...options, removedElement];
    dispatch('remove', {item: removedElement});
    isLoading = false;
  };

  const optionsVisibility = (state: boolean) => {
    isLoading = true;
    showOptions = state;
    isLoading = false;
  };

  const handleBlur = (): void => {
    isLoading = true;
    optionsVisibility(false);
    isLoading = false;
  };

  const handleOptionClick = (event: Event) => {
    isLoading = true;
    if (event !== null && event.target instanceof HTMLElement) {
      if (event.target.closest('.tag-remove')) {
        event.stopPropagation();
        const closestTag = event.target.closest('.tag') as HTMLElement;
        remove(closestTag.dataset.id);
      } else {
        optionsVisibility(true);
      }
    }
    isLoading = false;
  };

  const handleOptionMousedown = (event: Event) => {
    isLoading = true;
    if (event !== null && event.target instanceof HTMLElement) {
      const value = event.target.dataset.value;
      add(options.filter(option => option.value === value)[0]);
      options = options.filter(option => option.value !== value);
    }
    isLoading = false;
  };

  const splitContentOption = (option: SelectOption) => {
    isLoading = true;
    let optionName = '';
    if (splitContent) {
      option.name.split(':').forEach(element => {
        optionName += `<span> ${element} </span>`;
      });
    } else {
      optionName = option.name;
    }
    isLoading = true;
    return optionName;
  };

  const displaySelectedOption = (item: SelectOption) => {
    return splitContent ? item.name?.replace(':', ' ') : item.name;
  };
</script>

<div>
  <div class="tags" class:showOptions on:click={handleOptionClick}>
    {#each selectedOptions as item}
      <div
        data-testid="tag"
        class="tag"
        class:sveltekit-layout={$sveltekitContext}
        data-id={item.value}
      >
        <div class="tag-remove">&times</div>
        <span>
          {displaySelectedOption(item)}
        </span>
      </div>
    {/each}
  </div>
  {#if $sveltekitContext}
    <TextInput
      id="search"
      autocomplete="off"
      {placeholder}
      bind:value={inputValue}
      on:blur={handleBlur}
      on:click={handleOptionClick}
    />
  {:else}
    <input
      class="select-input form-control"
      class:newLayout
      autocomplete="off"
      bind:value={inputValue}
      on:blur={handleBlur}
      on:click={handleOptionClick}
      {placeholder}
    />
  {/if}
  <select
    name={selectName}
    bind:value={values}
    class="js-multiple-select-{selectId} hidden"
  >
    <slot />
  </select>

  {#if showOptions}
    <ul
      class="options"
      class:sveltekit-layout={$sveltekitContext}
      transition:fly={{duration: 200, y: 5}}
      on:mousedown|preventDefault={handleOptionMousedown}
    >
      {#each filtered as option}
        <li
          class:sveltekit-layout={$sveltekitContext}
          data-value={option.value}
        >
          {#if sveltekitContext}
            {option.name}
          {:else}
            {@html splitContentOption(option)}
          {/if}
        </li>
      {/each}
    </ul>
  {/if}
</div>

<style lang="postcss">
  .tags {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    position: relative;
  }

  .tag {
    align-items: center;
    border-radius: 0.2rem;
    border: 0.065rem solid var(--primary);
    color: var(--primary);
    cursor: pointer;
    display: flex;
    margin-bottom: 0.25rem;
    margin-right: 0.25rem;
    padding: 0.25rem 0.5rem;
    font-weight: bolder;
    font-size: 0.875rem;
    transition:
      color 0.15s ease-in-out,
      background-color 0.15s ease-in-out,
      border-color 0.15s ease-in-out,
      box-shadow 0.15s ease-in-out;

    &.sveltekit-layout {
      border: 0.065rem solid #29a197;
      color: #29a197;
    }
  }

  .tag:hover {
    color: white;
    background-color: var(--primary);
    border-color: var(--primary);

    &.sveltekit-layout {
      background-color: #29a197;
    }
  }

  .tag-remove {
    margin-right: 0.125rem;
  }

  .options {
    box-shadow: 0 0.5rem 1rem rgb(0 0 0 / 15%) !important;
    border-radius: 0.25rem;
    list-style: none;
    padding-left: 0;
    margin-top: 0.185rem;
    max-height: 18.75rem;
    overflow-y: auto;
    width: 100%;
  }

  li {
    background-color: #fff;
    cursor: pointer;
    padding: 0.75rem 1.25rem;

    & :global(span:nth-child(1)) {
      color: #101828;
      pointer-events: none;
    }
    & :global(span:nth-child(2)) {
      color: #667085;
      pointer-events: none;
    }
  }

  li:first-child {
    border-top-left-radius: 0.25rem;
    border-top-right-radius: 0.25rem;
  }

  li:last-child {
    border-bottom-left-radius: 0.25rem;
    border-bottom-right-radius: 0.25rem;
  }

  li:not(.selected):hover {
    background-color: var(--primary);
    color: white;

    &.sveltekit-layout {
      background-color: #29a197;
    }
  }

  .select-input {
    margin-bottom: 1rem;

    &.newLayout {
      box-sizing: border-box;
      padding: 0.625rem 0.875rem;
      gap: 0.5rem;
      height: 2.75rem;
      background: #ffffff;
      border: 0.065rem solid #d0d5dd;
      box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
      border-radius: 0.25rem;
      flex: none;
      order: 1;
      align-self: stretch;
      flex-grow: 0;
    }
  }

  .hidden {
    display: none;
  }
</style>
