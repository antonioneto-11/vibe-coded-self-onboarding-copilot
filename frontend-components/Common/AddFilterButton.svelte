<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import type {Filter} from 'Catalyst/components/FilterBadge';
  import Menu from 'Catalyst/components/Menu/Menu.svelte';
  import MenuItemDefault from 'Catalyst/components/MenuItemDefault/MenuItemDefault.svelte';
  import {createEventDispatcher} from 'svelte';
  import type {FilterListItem} from 'Utility/agGridTable/tabFilters';
  import type {TabItem} from 'Utility/agGridTable/types';

  export let filters: FilterListItem[];
  export let availableOptions: FilterListItem[] = filters;
  export let currentTab: TabItem;
  export let disabled: boolean = false;

  const dispatch = createEventDispatcher();

  const handleItemClick = (filter: Filter) => {
    dispatch('addFilter', filter);
  };
</script>

{#if availableOptions.length > 0}
  <div>
    <Button
      class="filter-button"
      style="tonal"
      label="Add Filter"
      labelClass={{class: 'hidden md:inline'}}
      leadingIcon="add"
      size="xs"
      {disabled}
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
