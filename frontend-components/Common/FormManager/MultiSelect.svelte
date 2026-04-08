<script lang="ts">
  import {onMount} from 'svelte';
  import {ValidationMessage} from '@felte/reporter-svelte';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let selectorItems: SelectorValue[] = null;
  export let rawValue: string = '';
  export let selectName: string = '';
  export let selectedItems: string[] = [];

  type SelectorValue = {
    key: string;
    label: string;
  };

  let values: SelectorValue[] = [];
  let searchString: string = '';
  let selector: HTMLElement;
  let showOptions: boolean = false;

  const removeTag = (code: string) => {
    values = values.filter(value => value.key !== code);
  };

  const toggleOptions = (state: boolean) => {
    showOptions = state;
  };

  const handleClickOutside = (event: Event) => {
    const target = event.target as HTMLElement;

    if (event && !selector?.contains(target)) toggleOptions(false);
  };

  const handleSelect = (option: SelectorValue) => {
    values = [...values, option];
    searchString = '';
  };

  const matchesSearch = (searchString: string) => {
    return selectorItems.filter(item => {
      return item.label.toLowerCase().includes(searchString.toLowerCase());
    });
  };

  onMount(() => {
    document.body.addEventListener('click', handleClickOutside);
  });

  $: rawValue = selectedItems.join(',');
  $: selectedItems = values.map(item => item.key);
  $: visibleOptions = searchString
    ? matchesSearch(searchString)
    : selectorItems;
  $: showPlaceholder = values.length === 0;
</script>

<div
  bind:this={selector}
  class="select-container form-group"
  data-testid="{selectName}-multi-tag-select"
  use:accessibilityClick={() => toggleOptions(true)}
>
  <div class="tags" class:placeholder={showPlaceholder}>
    {#each values as value}
      <div data-testid="tag" class="tag">
        <span>{value.label}</span>
        <div
          class="tag-remove"
          data-testid="tag-remove"
          use:accessibilityClick={() => removeTag(value.key)}
        >
          &times
        </div>
      </div>
    {/each}
    <div class="input-container">
      <input
        class="select-input"
        autocomplete="off"
        bind:value={searchString}
        placeholder={showPlaceholder ? 'Select your values' : null}
        data-testid="select-input"
      />
    </div>
  </div>

  {#if showOptions && visibleOptions}
    <div class="options-container" data-testid="options-container">
      <ul class="options" data-placeholder="No items">
        {#each visibleOptions as item}
          {#if !values.find(value => value.key === item.key)}
            <li
              class="item"
              data-testid="{item.key}-select-item"
              use:accessibilityClick={() => handleSelect(item)}
            >
              {item.label}
            </li>
          {/if}
        {/each}
      </ul>
    </div>
  {/if}

  <ValidationMessage for={selectName} let:messages={message}>
    {#if message}
      <div class="error-message">
        {message}
      </div>
    {/if}
  </ValidationMessage>
</div>

<style lang="postcss">
  .select-container {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    min-height: 2.75rem;
    border: 0.065rem solid #d0d5dd;
    box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;
    justify-content: center;
    flex: 1;
    margin: 0 0 0.5rem 0;
    height: fit-content;
    flex-basis: 50%;

    @media screen and (min-width: 1050px) {
      margin: 0 0.75rem 0.5rem 0;
    }
  }

  .tags {
    align-items: flex-start;
    display: flex;
    flex-wrap: wrap;
    width: 100%;
    padding: 0.2rem 0.2rem;
  }

  .tag {
    display: flex;
    align-items: center;
    border-radius: 0.375rem;
    border: 1px solid #d0d5dd;
    color: #344054;
    cursor: pointer;
    padding: 0.1rem 0.5rem;
    font-size: 0.875rem;
    margin: 0.15rem;
  }

  .input-container {
    display: flex;
    align-items: center;
    padding: 0px;
    width: auto;
    flex: 1 1 2.25rem;
    min-width: 2.25rem;
    margin: 0.15rem;
  }

  .select-input {
    background: none;
    border: none;
    outline: none;
    width: 100%;
    display: block;
    color: #353331;
  }

  .placeholder {
    padding: 0rem 0.5rem;
  }

  .tag-remove {
    margin-left: 0.125rem;
    font-size: 1.15rem;
    line-height: 0.95rem;
    color: #98a2b3;
  }

  .error-message {
    color: #cc5c33;
    margin-top: 0.25rem;
    font-size: 80%;
    width: 100%;
  }

  .options-container {
    position: absolute;
    left: 0;
    background: #fff;
    width: 100%;
    border-radius: 0.25rem;
    padding: 0.5rem 0rem;
    border: 0.065rem solid #d0d5dd;
    top: 100%;
    margin-top: 0.3rem;
    z-index: 1040;
  }

  .options {
    padding-left: 0;
    margin-left: 0;
    max-height: 150px;
    overflow-y: scroll;
  }

  .item {
    font-size: 14px;
    line-height: 1rem;
    list-style-type: none;
    padding: 0.8rem 0.9rem;
    cursor: pointer;

    &:hover,
    &:focus {
      background-color: #efefef;
    }
  }
</style>
