<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {
    FilterBadgeV2,
    type FilterBadgeV2Props,
  } from 'Catalyst/components/FilterBadgeV2';
  import {flip} from 'svelte/animate';
  import {
    getTableContext,
    type Filter,
    type FilterValue,
  } from './utils/tableContext';

  const tableContext = getTableContext();

  const getFilterProps = (
    filter: Filter,
    value: FilterValue
  ): FilterBadgeV2Props => {
    if (filter.filterType === 'text') {
      return {
        type: 'text',
        label: filter.label,
        key: filter.columnKey,
        value: value as string[] | null,
        config: filter.config,
        onValueChanged: handleValueChanged,
        onFilterRemoved: handleFilterRemoved,
      };
    } else if (filter.filterType === 'number') {
      return {
        type: 'number',
        label: filter.label,
        key: filter.columnKey,
        value: value as {min: number | null; max: number | null} | null,
        config: filter.config,
        onValueChanged: handleValueChanged,
        onFilterRemoved: handleFilterRemoved,
      };
    } else {
      return {
        type: 'date',
        label: filter.label,
        key: filter.columnKey,
        value: value as {start: string | null; end: string | null} | null,
        config: filter.config,
        onValueChanged: handleValueChanged,
        onFilterRemoved: handleFilterRemoved,
      };
    }
  };

  const {
    activeFilters,
    filterValues,
    clearAllFilters,
    setFilterValue,
    clearFilterColumn,
  } = tableContext;

  const handleValueChanged = (key: string, value: FilterValue) => {
    setFilterValue(key, value);
  };

  const handleFilterRemoved = (key: string) => {
    clearFilterColumn(key);
  };

  const handleClearFilters = () => {
    clearAllFilters();
  };

  $: hasActiveFilters = $activeFilters.length > 0;
</script>

<div
  class="filter-badges flex flex-row items-center w-full gap-2 flex-wrap"
  data-testid="filter-badges"
>
  {#each $activeFilters as filter (filter.columnKey)}
    <div animate:flip={{duration: 300}}>
      <FilterBadgeV2
        fitContent
        {...getFilterProps(filter, $filterValues[filter.columnKey] ?? null)}
      />
    </div>
  {/each}

  <slot />

  {#if hasActiveFilters}
    <Button
      class="filter-button"
      style="outlined"
      label="Reset"
      labelClass={{class: 'hidden md:inline'}}
      leadingIcon="restart_alt"
      size="24dp"
      data-testid="reset-filter-button"
      on:click={handleClearFilters}
    />
  {/if}
</div>

<style lang="scss">
  .filter-badges {
    & :global(.filter-button) {
      padding: 0.25rem 0.75rem !important;
    }
  }
</style>
