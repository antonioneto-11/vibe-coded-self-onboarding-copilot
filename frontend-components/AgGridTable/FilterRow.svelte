<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {FilterBadge} from 'Catalyst/components/FilterBadge';
  import AddFilterButton from 'Components/Common/AddFilterButton.svelte';
  import {flip} from 'svelte/animate';
  import type {
    FilterListItem,
    FilterOptions,
  } from 'Utility/agGridTable/tabFilters';
  import {
    AvailableConnectors,
    createTableFiltersStore,
  } from 'Utility/agGridTable/tabFilters';
  import type {
    AddConditionEvent,
    RemoveConditionEvent,
    RemoveFilterEvent,
    TabItem,
  } from 'Utility/agGridTable/types';

  export let currentTab: TabItem | undefined = undefined;
  export let filterKey: string | undefined = undefined; // Simple key for transversal filters
  export let filters: FilterListItem[] = [];
  export let filterOptions: FilterOptions;
  export let filtersStore = createTableFiltersStore(); // Accept custom filter store instance
  export let searchable: boolean = false;
  export let fullWidth: boolean = true;
  export let disabled: boolean = false;

  // Derive the store key from either filterKey (transversal) or currentTab.value (tab-specific)
  $: storeKey = filterKey || currentTab?.value || 'default';

  let availableOptions: FilterListItem[] = filters;

  const isOptionSelected = (value: string): boolean => {
    return $filtersStore[storeKey]?.some(
      filter => filter.filter.value === value
    );
  };

  export const updateAvailableOptions = (): void => {
    availableOptions = filters.filter(
      option => !isOptionSelected(option.value)
    );
  };
  // Reactively update available options when filters store or filters prop changes
  $: {
    void $filtersStore[storeKey]; // Access to ensure reactivity
    void filters; // Access to ensure reactivity when filters prop changes
    updateAvailableOptions();
  }

  const handleAddFilter = (event: CustomEvent<FilterListItem>): void => {
    const filter = event.detail;

    filtersStore.addFilter(storeKey, {
      connector: AvailableConnectors.OR,
      filter: {
        label: filter.label,
        value: filter.value,
        type: filter.type,
      },
      conditions: [],
    });

    updateAvailableOptions();
  };

  const handleRemoveFilter = (event: RemoveFilterEvent): void => {
    const filter = event.detail.filter;

    filtersStore.removeFilter(storeKey, filter);
    updateAvailableOptions();
  };

  const handleAddCondition = (event: AddConditionEvent): void => {
    const condition = event.detail;

    filtersStore.addCondition(storeKey, condition);
  };

  const handleRemoveCondition = (event: RemoveConditionEvent): void => {
    const condition = event.detail;

    filtersStore.removeCondition(storeKey, condition);
  };

  const handleClearFilters = (): void => {
    filtersStore.clearFilters(storeKey);
    updateAvailableOptions();
  };
</script>

<div
  class="filter-row flex flex-row items-center gap-2 flex-wrap"
  class:w-full={fullWidth}
  data-testid="filter-row"
>
  {#each $filtersStore[storeKey] || [] as tableFilter (tableFilter.filter.value)}
    {@const checkedValues = tableFilter.conditions.map(c => c.value)}
    {@const availableValues = filterOptions[tableFilter.filter.value] || []}
    <div animate:flip={{duration: 300}}>
      <FilterBadge
        filter={tableFilter.filter}
        filterAvailableValues={availableValues}
        {searchable}
        {checkedValues}
        on:addOption={handleAddCondition}
        on:removeOption={handleRemoveCondition}
        on:filterRemoved={handleRemoveFilter}
      />
    </div>
  {/each}
  <AddFilterButton
    bind:filters
    bind:availableOptions
    bind:currentTab
    {disabled}
    on:addFilter={handleAddFilter}
  />
  {#if ($filtersStore[storeKey] || []).length > 0}
    <Button
      class="filter-button"
      style="outlined"
      label="Reset"
      labelClass={{class: 'hidden md:inline'}}
      leadingIcon="restart_alt"
      size="xs"
      data-testid="reset-filter-button"
      on:click={handleClearFilters}
    />
  {/if}
</div>

<style lang="scss">
  .filter-row {
    & :global(.filter-button) {
      padding: 0.25rem 0.75rem !important;
    }
  }
</style>
