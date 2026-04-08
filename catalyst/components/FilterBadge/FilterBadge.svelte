<script lang="ts">
  import {scale, fly} from 'svelte/transition';
  import {Badge} from 'Catalyst/components/Badge';
  import {Checkbox, checkboxTvProps} from 'Catalyst/components/Checkbox';
  import {Menu} from 'Catalyst/components/Menu';
  import {DropdownItem} from 'flowbite-svelte';
  import {createEventDispatcher} from 'svelte';
  import type {FilterBadgeEvents, FilterItem, FilterBadgeProps} from './index';
  import {FilterCondition} from './index';
  import SearchInput from '../SearchInput/SearchInput.svelte';

  export let filter: FilterBadgeProps['filter'];
  export let filterAvailableValues: FilterBadgeProps['filterAvailableValues'] =
    [];
  export let searchable: FilterBadgeProps['searchable'] = false;
  export let multiple: FilterBadgeProps['multiple'] = true;
  export let pending: FilterBadgeProps['pending'] = false;
  export let trailingIcon: FilterBadgeProps['trailingIcon'] = undefined;
  export let ping: FilterBadgeProps['ping'] = false;
  // Optional prop to set initially checked values (useful when component remounts)
  export let checkedValues: string[] = [];
  export let fitContent: FilterBadgeProps['fitContent'] = false;
  export let showBulkActions: FilterBadgeProps['showBulkActions'] = false;
  export let defaultCheckedValues: string[] = [];

  const dispatch = createEventDispatcher<FilterBadgeEvents>();

  let menuOpen: boolean = false;
  // Initialize with checkedValues if provided, otherwise use defaultCheckedValues
  let checkedIdentifiers: Set<string> = new Set(
    checkedValues.length > 0 ? checkedValues : defaultCheckedValues
  );
  let searchTerm = '';
  let label: string = filter.label;

  const setsEqual = (a: Set<string>, b: string[]): boolean => {
    if (a.size !== b.length) return false;
    return b.every(val => a.has(val));
  };

  // Sync internal state when checkedValues prop changes
  let prevExternalCheckedValuesSet: Set<string> = new Set(checkedValues);
  $: if (!setsEqual(prevExternalCheckedValuesSet, checkedValues)) {
    // if external checked values have changed
    if (!setsEqual(checkedIdentifiers, checkedValues)) {
      // if external checked values are different from internal checked values, update internal checked values
      checkedIdentifiers = new Set(checkedValues);
    }
    prevExternalCheckedValuesSet = new Set(checkedValues);
  }

  // Clean up checkedIdentifiers when filterAvailableValues changes
  // Remove any checked values that are no longer in the available options
  $: {
    const availableIdentifiers = new Set(
      filterAvailableValues.map(item => {
        const normalized = normalizeFilterValue(item);
        return normalized.key ?? normalized.value;
      })
    );
    // Only keep checked identifiers that are still available
    const filteredIdentifiers = Array.from(checkedIdentifiers).filter(id =>
      availableIdentifiers.has(id)
    );
    // Only update if the filtered set is different from current set
    if (filteredIdentifiers.length !== checkedIdentifiers.size) {
      checkedIdentifiers = new Set(filteredIdentifiers);
    }
  }

  //Normalize filter values (string or {key, label}) into FilterItem type format
  const normalizeFilterValue = (
    item: string | {key: string; label: string}
  ): Omit<FilterItem, 'checked'> => {
    if (typeof item === 'string') {
      return {value: item};
    }
    return {key: item.key, value: item.label};
  };

  // Identifier getter (key if present, otherwise value)
  const getItemIdentifier = (item: FilterItem): string => {
    return item.key ?? item.value;
  };

  const getVisibleItems = (
    items: FilterItem[],
    searchTerm: string
  ): FilterItem[] => {
    if (!searchTerm) return items;

    const filtersHasKey = filterAvailableValues.some(item => item.key);
    return items.filter(item => {
      const optionValue = filtersHasKey
        ? {key: item.key, label: item.value}
        : item.value;

      return normalizeFilterValue(optionValue)
        .value.toLowerCase()
        .includes(searchTerm.toLowerCase());
    });
  };

  const handleClose = (e: MouseEvent) => {
    e.stopPropagation();
    dispatch('filterRemoved', {
      filter: filter.value,
    });
  };

  const handleChange = (changedItem: FilterItem) => {
    const changedItemIdentifier = getItemIdentifier(changedItem);
    const valueToDispatch = changedItem.key ?? changedItem.value;

    if (multiple) {
      const checked = !changedItem.checked;

      if (checked) {
        checkedIdentifiers = new Set([
          ...checkedIdentifiers,
          changedItemIdentifier,
        ]);
        dispatch('addOption', {
          filter: filter.value,
          value: valueToDispatch,
          condition: FilterCondition.EQUALS,
        });
      } else {
        checkedIdentifiers = new Set(
          [...checkedIdentifiers].filter(id => id !== changedItemIdentifier)
        );
        dispatch('removeOption', {
          filter: filter.value,
          value: valueToDispatch,
        });
      }
    } else {
      checkedItems = [changedItem];
      checkedIdentifiers = new Set([changedItemIdentifier]);
      menuOpen = false;

      dispatch('addOption', {
        filter: filter.value,
        value: valueToDispatch,
        condition: FilterCondition.EQUALS,
      });
    }
  };

  const handleSelectAll = () => {
    const allIdentifiers = filterableItems.map(item => getItemIdentifier(item));
    checkedIdentifiers = new Set(allIdentifiers);
    dispatch('bulkSelect', {
      filter: filter.value,
      values: allIdentifiers,
    });
  };

  const handleResetToDefault = () => {
    const defaults = new Set(defaultCheckedValues ?? []);
    checkedIdentifiers = defaults;
    dispatch('bulkSelect', {
      filter: filter.value,
      values: [...defaults],
    });
  };

  $: filterableItems = filterAvailableValues.map(item => {
    const normalized = normalizeFilterValue(item);
    const identifier = normalized.key ?? normalized.value;
    return {
      ...normalized,
      checked: checkedIdentifiers.has(identifier),
    };
  });
  $: visibleItems = getVisibleItems(filterableItems, normalizedSearchTerm);

  $: if (!menuOpen && searchTerm) {
    searchTerm = '';
  }

  $: checkedItems = filterableItems.filter(item => item.checked);
  $: normalizedSearchTerm = searchTerm.trim().toLowerCase();

  $: if (checkedItems.length === 0 || pending) {
    label = filter.label;
  } else {
    label = `${filter.label}: ${checkedItems
      .map(item => item.value)
      .join(', ')}`;
  }

  $: checkboxTvSlots = checkboxTvProps();
</script>

<div
  in:scale={{duration: 150, start: 0.8}}
  out:fly={{x: -20, duration: 150}}
  data-testid="filter-badge"
>
  <button
    type="button"
    class:max-w-52={!fitContent}
    data-testid={`filter-badge-button-${filter.value}`}
    on:click|stopPropagation={() => (menuOpen = !menuOpen)}
  >
    <Badge
      {label}
      class="[&>span:not(:first-child)]:truncate {fitContent
        ? '[&>span:not(:first-child)]:max-w-full'
        : '[&>span:not(:first-child)]:max-w-40'}"
      leadingIcon
      size="sm"
      customLeadingIconGlyph="filter_list"
      semantic={pending ? 'warning' : 'brand'}
      onClose={handleClose}
      {trailingIcon}
      {ping}
    />
  </button>

  {#if menuOpen}
    <Menu bind:open={menuOpen}>
      {#if searchable}
        <div class="px-3 py-2">
          <SearchInput
            placeholder="Search"
            aria-label="Search options"
            bind:value={searchTerm}
            inputTestId={`filter-search-input-${filter.value}`}
            size="40dp"
          />
        </div>
      {/if}
      <div class="max-h-60 overflow-y-auto flex flex-col">
        {#if visibleItems.length}
          {#each visibleItems as item (getItemIdentifier(item))}
            <DropdownItem
              on:click={() => handleChange(item)}
              data-testid="filter-badge-dropdown-item-{getItemIdentifier(item)}"
            >
              {#if multiple}
                <div class="pointer-events-none flex items-center w-full">
                  <Checkbox
                    class="w-4 h-4 self-center"
                    label={item.value}
                    checked={item.checked}
                  />
                </div>
              {:else}
                <button
                  type="button"
                  class={checkboxTvSlots.label()}
                  data-testid="filter-badge-single-select-item-{getItemIdentifier(
                    item
                  )}"
                >
                  {item.value}
                </button>
              {/if}
            </DropdownItem>
          {/each}
        {:else}
          <DropdownItem disabled>
            <span class="text-gray-500">
              {normalizedSearchTerm
                ? 'No matching options'
                : 'No options available'}
            </span>
          </DropdownItem>
        {/if}
      </div>
      {#if showBulkActions && multiple}
        <div
          class="flex flex-col items-start justify-between border-t border-gray-200 px-3 py-2 gap-2"
          data-testid="filter-badge-bulk-actions"
        >
          <button
            type="button"
            class="text-xs font-medium text-[--palettes-brand-color-500] hover:text-[--palettes-brand-color-700]"
            on:click={handleSelectAll}
            data-testid="filter-badge-select-all"
          >
            Select all
          </button>
          <button
            type="button"
            class="text-xs font-medium text-[--palettes-brand-color-500] hover:text-[--palettes-brand-color-700]"
            on:click={handleResetToDefault}
            data-testid="filter-badge-reset-to-default"
          >
            Reset to default
          </button>
        </div>
      {/if}
    </Menu>
  {/if}
</div>
