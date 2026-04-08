<script lang="ts">
  import type {
    ColDef,
    ICellRendererParams,
    ValueFormatterParams,
  } from 'ag-grid-community';
  import {Pagination} from 'Catalyst/components/Pagination';
  import {SkeletonLoader} from 'Catalyst/components/SkeletonLoader';
  import {
    TableContextProvider,
    BaseTable,
  } from 'Catalyst/components/Table/ContextComponents';
  import {buildCellRendererSelector} from 'Utility/agGridTable/buildCellRendererSelector';
  import type {DividendRound} from 'Utility/enterprises/dividends/types';
  import {
    statusBadge,
    formatCurrency,
    formatDate,
  } from 'Utility/dividends/formatting';
  import StatusBadgeCell from './StatusBadgeCell.svelte';

  export let rounds: DividendRound[] = [];
  export let loading = true;
  export let page = 0;
  export let pageSize = 25;
  export let rowsCount = 0;
  export let emptyMessage = 'No dividend rounds yet';
  export let emptyDescription =
    'Dividend rounds will appear here once created.';
  export let onSelect: (round: DividendRound) => void = () => {};
  export let onPageChange: (page: number) => void = () => {};

  $: rowData = Array.isArray(rounds) ? rounds : [];
  $: totalPages = Math.ceil(rowsCount / pageSize);

  const totalPayments = (r: DividendRound) =>
    r.payments_pending +
    r.payments_processing +
    r.payments_posted +
    r.payments_failed +
    r.payments_cancelled +
    r.payments_returned;

  const statusCellRenderer = (params: ICellRendererParams) => {
    const badge = statusBadge[params.value];
    if (!badge) return undefined;
    return buildCellRendererSelector(params, StatusBadgeCell, {
      config: badge,
      fallback: params.value,
    });
  };

  const columnDefs: ColDef[] = [
    {
      headerName: 'Name',
      field: 'title',
      minWidth: 200,
      sortable: false,
    },
    {
      headerName: 'Status',
      field: 'status',
      minWidth: 120,
      sortable: false,
      cellRendererSelector: statusCellRenderer,
    },
    {
      headerName: 'Total Amount',
      field: 'total_amount_cents',
      minWidth: 140,
      sortable: false,
      valueFormatter: (p: ValueFormatterParams) =>
        formatCurrency(p.value ?? 0, p.data?.currency?.toUpperCase() ?? 'USD'),
    },
    {
      headerName: 'Payments',
      minWidth: 100,
      sortable: false,
      valueGetter: p => totalPayments(p.data),
    },
    {
      headerName: 'Posted',
      field: 'payments_posted',
      minWidth: 80,
      sortable: false,
    },
    {
      headerName: 'Failed',
      field: 'payments_failed',
      minWidth: 80,
      sortable: false,
    },
    {
      headerName: 'Payment Date',
      field: 'payment_date',
      minWidth: 140,
      sortable: false,
      valueFormatter: (p: ValueFormatterParams) => formatDate(p.value),
    },
    {
      headerName: 'Created',
      field: 'created_at',
      minWidth: 140,
      sortable: false,
      valueFormatter: (p: ValueFormatterParams) => formatDate(p.value),
    },
  ];

  const handleCellClicked = (event: {data?: DividendRound}) => {
    if (event.data) {
      onSelect(event.data);
    }
  };
</script>

<div
  class="h-full min-h-0 flex flex-col flex-1"
  data-testid="dividend-rounds-table"
>
  {#if loading}
    <div class="p-6">
      <SkeletonLoader />
      <SkeletonLoader class="mt-3" />
      <SkeletonLoader class="mt-3" />
    </div>
  {:else if rowData.length === 0}
    <div class="p-12 text-center">
      <p class="text-base font-medium text-neutral-900 mb-1">{emptyMessage}</p>
      <p class="text-sm text-neutral-500 m-0">{emptyDescription}</p>
    </div>
  {:else}
    <TableContextProvider
      {rowData}
      {columnDefs}
      disableRowSelection
      onCellClicked={handleCellClicked}
      getRowId={params => String(params.data.id)}
    >
      <div class="flex flex-1 min-h-[400px]">
        <BaseTable />
      </div>
    </TableContextProvider>

    {#if totalPages > 1}
      <div class="flex justify-center px-4 py-3">
        <Pagination
          pagesCount={totalPages}
          currentPage={page + 1}
          on:click={e => onPageChange(e.detail - 1)}
        />
      </div>
    {/if}
  {/if}
</div>
