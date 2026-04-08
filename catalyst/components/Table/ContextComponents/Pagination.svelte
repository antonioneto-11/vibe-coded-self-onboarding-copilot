<script lang="ts">
  import {Pagination as BasePagination} from 'Catalyst/components/Pagination';
  import {onDestroy} from 'svelte';
  import type {GridApi} from 'ag-grid-community';
  import {getTableContext} from './utils/tableContext';

  const tableContext = getTableContext();

  const {gridApi} = tableContext;

  let pagesCount = 1;
  let currentPage = 1;
  let subscribedApi: GridApi | null = null;

  const updatePaginationState = () => {
    if (!$gridApi) return;

    pagesCount = $gridApi.paginationGetTotalPages() || 1;
    currentPage = ($gridApi.paginationGetCurrentPage() || 0) + 1;
  };

  const handlePageChange = (event: CustomEvent<{page: number}>) => {
    if (!$gridApi) return;
    $gridApi.paginationGoToPage(event.detail.page - 1);
  };

  $: if ($gridApi && $gridApi !== subscribedApi) {
    if (subscribedApi) {
      subscribedApi.removeEventListener(
        'paginationChanged',
        updatePaginationState
      );
    }

    subscribedApi = $gridApi;
    updatePaginationState();
    $gridApi.addEventListener('paginationChanged', updatePaginationState);
  }

  onDestroy(() => {
    if (subscribedApi) {
      subscribedApi.removeEventListener(
        'paginationChanged',
        updatePaginationState
      );
    }
  });
</script>

{#if pagesCount > 1}
  <BasePagination
    {pagesCount}
    {currentPage}
    on:change={handlePageChange}
    {...$$restProps}
  />
{/if}
