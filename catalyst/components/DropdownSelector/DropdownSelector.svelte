<script lang="ts">
  import ArrowDown from 'Components/Common/icons/ArrowDown.svelte';
  import {createEventDispatcher} from 'svelte';

  type Option = {
    label: string;
    value: string;
  };

  const dispatchEvent = createEventDispatcher();

  export let currentValue: string;
  export let options: Option[];

  const onSelect = (value: string) => {
    currentValue = value;
    dispatchEvent('select', value);
  };
</script>

<div>
  <button
    class="dropdown-button dropdown-selector-button"
    type="button"
    id="dropdown-selector"
    data-toggle="dropdown"
    data-testid="dropdown-selector"
  >
    <div class="dropdown-button-content">
      <div data-testid="selected-option">
        {options.find(option => option.value === currentValue).label}
      </div>
      <div class="arrow-icon-container">
        <ArrowDown />
      </div>
    </div>
  </button>
  <div class="dropdown-menu">
    <div class="dropdown-menu-content" data-testid="dropdown-items">
      {#each options as option}
        <button class="option-item" on:click={() => onSelect(option.value)}>
          {option.label}
        </button>
      {/each}
    </div>
  </div>
</div>

<style lang="postcss">
  .dropdown-selector-button {
    padding: 0.5rem 1rem;
    font-size: 0.875rem;
    font-weight: 500;
    color: #29a197;
    border-radius: 1.5rem;
    white-space: normal;
    word-wrap: break-word;
    display: inline-block;
    text-align: center;
    vertical-align: middle;
    cursor: pointer;
    border: none;
    background-color: transparent;

    &:hover,
    &:focus,
    &:active {
      background-color: #f4f9f8;
      border: none;
      outline: none;
    }

    &:global svg {
      width: 0.7rem;
      height: 0.45rem;
    }

    &:global svg path {
      stroke: #29a197;
    }
  }

  .dropdown-button-content {
    display: flex;
    gap: 0.5rem;
  }

  .arrow-icon-container {
    width: 1.25rem;
    height: 1.25rem;
  }

  .option-item {
    display: flex;
    padding: 0.5rem 1rem;
    align-items: center;
    align-self: stretch;
    color: #374151;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 400;
    line-height: 150%;
    background-color: transparent;
    border: none;
    outline: none;

    &:hover,
    &:focus,
    &:active {
      background-color: #f3f3f3;
      border: none;
      outline: none;
    }
  }

  .dropdown-menu {
    border-radius: 0.5rem;
    background: #fff;
    box-shadow:
      0px 4px 6px -1px rgba(0, 0, 0, 0.1),
      0px 2px 4px -2px rgba(0, 0, 0, 0.05);
    z-index: 1000;
  }

  .dropdown-menu-content {
    display: flex;
    padding: 0.25rem 0;
    flex-direction: column;
    align-items: flex-start;
    align-self: stretch;
  }
</style>
