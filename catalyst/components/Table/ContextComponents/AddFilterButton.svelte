<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Menu from 'Catalyst/components/Menu/Menu.svelte';
  import MenuItemDefault from 'Catalyst/components/MenuItemDefault/MenuItemDefault.svelte';
  import {getTableContext, type Filter} from './utils/tableContext';

  const tableContext = getTableContext();

  const {filterDefinitions, activeFilters, addFilter} = tableContext;

  $: availableOptions = $filterDefinitions.filter(
    def => !$activeFilters.some(active => active.columnKey === def.columnKey)
  );

  const handleItemClick = (filter: Filter) => {
    addFilter(filter);
  };
</script>

{#if $filterDefinitions.length > 0}
  <div class="text-nowrap">
    <Button
      style="tonal"
      semantic="brand"
      class=""
      label="Add Filter"
      disabled={availableOptions.length === 0}
      leadingIcon="add"
      size="24dp"
      data-testid="add-filter-button"
    />
    <Menu data-testid="add-filter-menu">
      {#each availableOptions as option}
        <MenuItemDefault
          label={option.label}
          on:click={() => handleItemClick(option)}
        />
      {/each}
    </Menu>
  </div>
{/if}
