<script lang="ts">
  /**
   * SortBridge registers a sortChanged event listener directly on the AG Grid
   * API (via TableContext). This bypasses TableContextProvider's onSortChanged
   * prop — which only forwards individual Column objects and misses the
   * cleared-sort case — giving us access to the full SortChangedEvent.
   *
   * We only act on user-initiated sort events. Programmatic sources
   * ('api', 'columnModel', 'gridInitializing') are ignored to prevent
   * redundant API calls when column defs are rebuilt after a sort change.
   */
  import {getTableContext} from 'Catalyst/components/Table/ContextComponents';
  import type {SortChangedEvent} from 'ag-grid-community';
  import {onDestroy} from 'svelte';

  export let onSortChanged:
    | ((sort: {colId: string; sort: string} | null) => void)
    | undefined = undefined;

  const {gridApi} = getTableContext();

  let unsubscribeApi: (() => void) | null = null;
  let removeListener: (() => void) | null = null;

  const USER_SORT_SOURCES = new Set([
    'uiColumnSorted',
    'uiColumnSortedByHeader',
  ]);

  const handleSortChanged = (event: SortChangedEvent): void => {
    if (!USER_SORT_SOURCES.has(event.source as string)) return;

    const sorted = event.api
      .getColumnState()
      .filter(col => col.sort !== null && col.sort !== undefined);

    onSortChanged?.(
      sorted.length > 0
        ? {colId: sorted[0].colId, sort: sorted[0].sort as string}
        : null
    );
  };

  unsubscribeApi = gridApi.subscribe(api => {
    if (removeListener) {
      removeListener();
      removeListener = null;
    }

    if (api) {
      api.addEventListener('sortChanged', handleSortChanged);
      removeListener = () => {
        try {
          api.removeEventListener('sortChanged', handleSortChanged);
        } catch (error) {
          console.error(
            '[SortBridge] Failed to remove sortChanged listener:',
            error
          );
        }
      };
    }
  });

  onDestroy(() => {
    removeListener?.();
    unsubscribeApi?.();
  });
</script>
