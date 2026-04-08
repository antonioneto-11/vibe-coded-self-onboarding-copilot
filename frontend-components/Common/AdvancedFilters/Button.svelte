<script lang="ts">
  import {advancedFiltersStore} from 'Store/common/AdvancedFiltersStore';
  import ArrowDropDown from 'Components/Common/icons/ArrowDropDown.svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  export let isFiltersOpen: boolean = false;

  $: buttonText = $newStyleStore
    ? 'Filters'
    : !isFiltersOpen
      ? 'Show advanced filters'
      : 'Hide advanced filters';

  const openAdvancedFilters = (): void => {
    isFiltersOpen = !isFiltersOpen;
  };
</script>

<button
  on:click={openAdvancedFilters}
  type="button"
  data-testid="show-filters-button"
  class={$newStyleStore
    ? 'filter-button-new'
    : 'btn btn-outline filter-button show-filters-button'}
  class:is-active={$advancedFiltersStore.length > 0}
>
  {buttonText}
  {#if $newStyleStore}
    <ArrowDropDown color="#29A197" />
  {:else}
    {$advancedFiltersStore.length > 0
      ? `(${$advancedFiltersStore.length})`
      : ''}
  {/if}
</button>

<style>
  .filter-button {
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    border-radius: 4px;
    font-weight: 500;
    font-size: 14px;
    line-height: 20px;
    padding: 0.5rem 14px;
    color: #344054;
  }

  .show-filters-button {
    margin: 0 0.5rem;
    padding: 10px 1rem;
  }

  .is-active {
    background: #eaf5f4;
    border: 1px solid #eaf5f4;
    color: #257a73;
  }

  .filter-button-new {
    display: flex;
    padding: 0.5rem 1rem;
    justify-content: center;
    align-items: center;
    gap: 0.25rem;
    border-radius: 999px;
    color: #29a197;
    font-size: 0.75rem;
    font-weight: 500;
    line-height: 1rem;
    border: none;
    background: rgba(255, 255, 255, 0);

    &:focus {
      outline: none;
    }
  }
</style>
