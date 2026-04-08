<script lang="ts">
  import SearchInput from 'Catalyst/components/SearchInput/SearchInput.svelte';
  import {onDestroy} from 'svelte';
  import {getTableContext} from './utils/tableContext';

  export let placeholder: string = 'Search...';
  export let debounceMs: number = 300;

  const tableContext = getTableContext();

  const {searchTerm, applyAdvancedFilterModel} = tableContext;

  let inputValue = $searchTerm;
  let debounceTimer: ReturnType<typeof setTimeout> | null = null;

  const unsubscribe = searchTerm.subscribe(value => {
    inputValue = value;
  });

  // Debounce the search input
  const handleInput = () => {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }

    debounceTimer = setTimeout(() => {
      searchTerm.set(inputValue);
      applyAdvancedFilterModel();
    }, debounceMs);
  };

  // Handle clear button
  const handleClear = () => {
    inputValue = '';
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
    searchTerm.set('');
    applyAdvancedFilterModel();
  };

  // Cleanup on destroy
  onDestroy(() => {
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
    unsubscribe();
  });
</script>

<SearchInput
  bind:value={inputValue}
  {placeholder}
  on:input={handleInput}
  on:clear={handleClear}
  class="max-w-60"
  {...$$restProps}
/>
