<script lang="ts">
  import {onMount} from 'svelte';
  import GICS from 'gics';
  import {ValidationMessage} from '@felte/reporter-svelte';
  import Sector from 'Components/deals/SelfOnboarding/v2/components/IndustrySelector/Sector.svelte';
  import {
    MAX_INDUSTRIES_NUMBER,
    getSelectedNameByCode,
  } from 'Utility/deals/SelfOnboarding/v2/industrySelectorUtility';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let values: Array<string> = [];
  export let selectName: string;

  let showOptions: boolean = false;
  let selector: HTMLElement;
  let searchString: string = '';

  const sectors = new GICS('root').children;

  const removeIndustry = (code: string) => {
    values = values.filter(value => value !== code);
  };

  const toggleOptions = (state: boolean) => {
    if (maxIndustriesReached) return;

    showOptions = state;
  };

  const handleClickOutside = (event: Event) => {
    const target = event.target as HTMLElement;

    if (event && !selector?.contains(target)) toggleOptions(false);
  };

  const handleSelect = (event: CustomEvent) => {
    const code = event.detail.code;

    if (maxIndustriesReached) return;
    if (values.find(value => value === code)) return;

    values = [...values, code];
    searchString = '';
  };

  $: showPlaceholder = values.length === 0;
  $: maxIndustriesReached = values.length >= MAX_INDUSTRIES_NUMBER;

  onMount(() => {
    document.body.addEventListener('click', handleClickOutside);
  });
</script>

<div bind:this={selector}>
  <div
    class="select-container"
    use:accessibilityClick={() => toggleOptions(true)}
    data-testid="industries-selector"
  >
    <div class="tags" class:placeholder={showPlaceholder}>
      {#each values as value}
        <div data-testid="tag" class="tag">
          <span>
            {getSelectedNameByCode(value)}
          </span>
          <div
            class="tag-remove"
            data-testid="tag-remove"
            use:accessibilityClick={() => removeIndustry(value)}
          >
            &times
          </div>
        </div>
      {/each}
      <div class="input-container">
        <input
          class="select-input"
          autocomplete="off"
          data-testid="text-input"
          bind:value={searchString}
          placeholder={showPlaceholder
            ? 'Select your industry (pick at least one) *'
            : null}
          disabled={maxIndustriesReached}
        />
      </div>
    </div>
  </div>

  {#if showOptions && !maxIndustriesReached}
    <div class="options-container">
      <ul class="options" data-placeholder="No items">
        {#each sectors as sector, index}
          <Sector
            {sector}
            isLast={index === sectors.length - 1}
            {searchString}
            {values}
            on:select={handleSelect}
          />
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

  {#key values}
    <select
      name={selectName}
      value={values}
      class="d-none"
      multiple
      data-testid="hidden-select-input"
    >
      {#each values as value}
        <option {value} />
      {/each}
    </select>
  {/key}
</div>

<style lang="postcss">
  .select-container {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    box-sizing: border-box;
    min-height: 2.75rem;
    background: transparent;
    border: 0.065rem solid #d0d5dd;
    box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
    border-radius: 0.25rem;
    justify-content: center;

    &:focus-within,
    &:focus {
      border: 1px solid #abd6d3;
      box-shadow:
        0px 1px 2px 0px rgba(16, 24, 40, 0.05),
        0px 0px 0px 4px #eaf5f4;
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
    resize: none;
    padding: 0px;
    color: #353331;

    &:focus,
    &:hover,
    &:active {
      outline: none;
      border: none;
      box-shadow: none;
    }
  }

  .placeholder {
    padding: 0 0.875rem;
  }

  .tag-remove {
    margin-left: 0.125rem;
    font-size: 1.15rem;
    line-height: 0.95rem;
    color: #98a2b3;
  }

  .options-container {
    margin-top: 0.5rem;
    box-shadow: 0 0.5rem 1rem rgb(0 0 0 / 15%) !important;
    border-radius: 8px;
    padding-right: 0.1rem;
    width: 100%;
    border: 1px solid #f2f4f7;
    background-color: #f9fafb;
    max-height: 18.75rem;
    margin-top: 0.185rem;
  }

  .options {
    list-style: none;
    overflow-y: auto;
    width: 100%;
    max-height: 18.75rem;
    padding-left: 0;
    margin-bottom: 0;
  }

  .options:empty {
    padding: 0.5rem 1rem;
  }

  .options:empty:before {
    content: attr(data-placeholder);
    color: gray;
  }

  .options::-webkit-scrollbar {
    width: 0.5rem;
  }

  .options::-webkit-scrollbar-thumb {
    background-color: #eaecf0;
    border-radius: 6px;
  }

  .options::-webkit-scrollbar-thumb:hover {
    background-color: #eaecf0;
  }

  .error-message {
    color: #cc5c33;
    margin-top: 0.25rem;
    font-size: 80%;
    width: 100%;
  }
</style>
