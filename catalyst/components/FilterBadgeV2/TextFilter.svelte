<script lang="ts">
  import {Checkbox, checkboxTvProps} from 'Catalyst/components/Checkbox';
  import {DropdownItem} from 'flowbite-svelte';
  import type {
    TextFilterValue,
    TextFilterValueChangedCallback,
    TextFilterConfig,
  } from '.';
  import SearchInput from '../SearchInput/SearchInput.svelte';
  import {
    type FilterItem,
    normalizeFilterOption,
    getItemIdentifier,
    filterItemsBySearchTerm,
    computeTextFilterChange,
  } from './utils';

  export let key: string;
  export let value: TextFilterValue = null;
  export let config: TextFilterConfig;
  export let onValueChanged: TextFilterValueChangedCallback;
  export let onMenuClose: (() => void) | undefined = undefined;
  export let menuOpen: boolean = false;

  $: searchable = config.searchable ?? false;
  $: multiple = config.multiple ?? false;

  let searchTerm = '';
  let checkedIdentifiers: Set<string> = new Set(value || []);

  const setsEqual = (a: Set<string>, b: string[]): boolean => {
    if (a.size !== b.length) return false;
    return b.every(val => a.has(val));
  };

  let prevExternalValue: string[] = value || [];
  $: if (value !== null && !setsEqual(new Set(prevExternalValue), value)) {
    if (!setsEqual(checkedIdentifiers, value)) {
      checkedIdentifiers = new Set(value);
    }
    prevExternalValue = [...value];
  } else if (value === null && checkedIdentifiers.size > 0) {
    checkedIdentifiers = new Set();
    prevExternalValue = [];
  }

  const handleChange = (changedItem: FilterItem) => {
    const result = computeTextFilterChange(
      changedItem,
      checkedIdentifiers,
      multiple
    );
    checkedIdentifiers = result.newIdentifiers;
    onValueChanged(key, result.valueToEmit);

    if (!multiple && onMenuClose) {
      onMenuClose();
    }
  };

  let options: TextFilterConfig['options'] = config.options;
  let prevOptions: TextFilterConfig['options'] = config.options;
  let prevMenuOpen = false;

  $: {
    const menuJustOpened = menuOpen && !prevMenuOpen;
    const menuJustClosed = !menuOpen && prevMenuOpen;
    const optionsChanged =
      JSON.stringify(config.options) !== JSON.stringify(prevOptions);

    if (menuJustOpened || menuJustClosed || (!menuOpen && optionsChanged)) {
      options = [...config.options].sort((a, b) => {
        const aNormalized = normalizeFilterOption(a);
        const bNormalized = normalizeFilterOption(b);

        const aSelected = checkedIdentifiers.has(
          getItemIdentifier(aNormalized as FilterItem)
        );
        const bSelected = checkedIdentifiers.has(
          getItemIdentifier(bNormalized as FilterItem)
        );

        if (aSelected === bSelected) return 0;
        return aSelected ? -1 : 1;
      }) as typeof config.options;
    } else if (menuOpen && optionsChanged) {
      options = config.options;
    }

    prevMenuOpen = menuOpen;
    prevOptions = config.options;
  }

  $: filterableItems = options.map(item => {
    const normalized = normalizeFilterOption(item);
    const identifier = normalized.key ?? normalized.value;

    return {
      ...normalized,
      checked: checkedIdentifiers.has(identifier),
    };
  });
  $: visibleItems = filterItemsBySearchTerm(
    filterableItems,
    normalizedSearchTerm,
    config.options
  );

  $: normalizedSearchTerm = searchTerm.trim().toLowerCase();

  $: checkboxTvSlots = checkboxTvProps();
</script>

{#if searchable}
  <div class="px-3 py-2">
    <SearchInput
      placeholder="Search"
      aria-label="Search options"
      bind:value={searchTerm}
      inputTestId={`filter-search-input-${key}`}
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
        {normalizedSearchTerm ? 'No matching options' : 'No options available'}
      </span>
    </DropdownItem>
  {/if}
</div>
