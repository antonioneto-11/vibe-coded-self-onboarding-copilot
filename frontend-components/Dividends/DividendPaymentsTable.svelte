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
  import type {DividendPayment} from 'Utility/enterprises/dividends/types';
  import {
    paymentBadge,
    formatCurrency,
    formatDate,
  } from 'Utility/dividends/formatting';
  import StatusBadgeCell from './StatusBadgeCell.svelte';

  export let payments: DividendPayment[] = [];
  export let loading = true;
  export let page = 0;
  export let pageSize = 25;
  export let rowsCount = 0;
  export let onPageChange: (page: number) => void = () => {};

  $: rowData = Array.isArray(payments) ? payments : [];
  $: totalPages = Math.ceil(rowsCount / pageSize);

  const formatShares = (shares: number | null): string => {
    if (shares === null || shares === undefined) return '\u2014';
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 4,
    }).format(shares);
  };

  const statusCellRenderer = (params: ICellRendererParams) => {
    const badge = paymentBadge[params.value];
    if (!badge) return undefined;
    return buildCellRendererSelector(params, StatusBadgeCell, {
      config: badge,
      fallback: params.value,
    });
  };

  const columnDefs: ColDef[] = [
    {
      headerName: 'Shareholder',
      field: 'shareholder_name',
      minWidth: 180,
      sortable: false,
      valueFormatter: (p: ValueFormatterParams) => p.value || '\u2014',
    },
    {
      headerName: 'Amount',
      field: 'amount_cents',
      minWidth: 130,
      sortable: false,
      valueFormatter: (p: ValueFormatterParams) =>
        formatCurrency(p.value ?? 0, p.data?.currency?.toUpperCase() ?? 'USD'),
    },
    {
      headerName: 'Status',
      field: 'payment_status',
      minWidth: 120,
      sortable: false,
      cellRendererSelector: statusCellRenderer,
    },
    {
      headerName: 'Shares',
      field: 'number_of_shares',
      minWidth: 100,
      sortable: false,
      valueFormatter: (p: ValueFormatterParams) => formatShares(p.value),
    },
    {
      headerName: 'Succeeded At',
      field: 'succeeded_at',
      minWidth: 140,
      sortable: false,
      valueFormatter: (p: ValueFormatterParams) => formatDate(p.value),
    },
    {
      headerName: 'External ID',
      field: 'external_shareholder_id',
      minWidth: 130,
      sortable: false,
      valueFormatter: (p: ValueFormatterParams) => p.value || '\u2014',
    },
    {
      headerName: 'Failure / Return',
      minWidth: 180,
      sortable: false,
      valueGetter: p => {
        if (p.data?.failure_reason) return p.data.failure_reason;
        if (p.data?.return_code) return `Return: ${p.data.return_code}`;
        return '\u2014';
      },
    },
  ];
</script>

<div
  class="h-full min-h-0 flex flex-col flex-1"
  data-testid="dividend-payments-table"
>
  {#if loading}
    <div class="p-6">
      <SkeletonLoader />
      <SkeletonLoader class="mt-3" />
      <SkeletonLoader class="mt-3" />
    </div>
  {:else if rowData.length === 0}
    <div class="p-12 text-center">
      <p class="text-base font-medium text-neutral-900 mb-1">No payments yet</p>
      <p class="text-sm text-neutral-500 m-0">
        Payments will appear here after importing via CSV.
      </p>
    </div>
  {:else}
    <TableContextProvider
      {rowData}
      {columnDefs}
      disableRowSelection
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
