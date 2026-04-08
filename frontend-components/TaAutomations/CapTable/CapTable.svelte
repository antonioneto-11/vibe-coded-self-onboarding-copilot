<script lang="ts">
  import type {ColDef} from 'ag-grid-community';
  import AgGridTable from 'Components/AgGridTable/AgGridTable.svelte';
  import DropDownMenu from 'Components/TaAutomations/CapTable/DropDownMenu.svelte';
  import {onMount} from 'svelte';
  import {filterOptionsStore} from 'Utility/agGridTable/tabFilters';
  import type {TabItem, TableParams} from 'Utility/agGridTable/types';
  import {
    capTableFilters,
    getFilterOptions,
    updateColumnDefs,
  } from 'Utility/taAutomations/capTable';
  import {
    getCapTableColumnDefs,
    getCapTableData,
    getCapTableSummaryFooter,
  } from 'Utility/taAutomations/capTable/data';
  import {CapTableTabs} from 'Utility/taAutomations/capTable/types';

  export let companyId: string;

  const tabItems: TabItem[] = [
    {
      title: 'Investors',
      value: CapTableTabs.INVESTORS,
      initialContext: {
        page: 1,
        perPage: 25,
        sorting: {
          field: 'investment_amount',
          order: 'desc' as const,
        },
      },
    },
  ];

  const rowDataFn = (params: TableParams) => {
    return getCapTableData(companyId, params);
  };

  const columnDefsFn = () => {
    return getCapTableColumnDefs(companyId);
  };

  const summaryFooterFn = (params: TableParams) => {
    return getCapTableSummaryFooter(companyId, params);
  };

  const updateColumnDefsFn = (columnDefs: ColDef[]) => {
    return updateColumnDefs(columnDefs);
  };

  onMount(async () => {
    await getFilterOptions(companyId);
  });
</script>

<AgGridTable
  {rowDataFn}
  {columnDefsFn}
  {summaryFooterFn}
  {tabItems}
  {updateColumnDefsFn}
  disableRowSelection
  filters={capTableFilters}
  bind:filterOptions={$filterOptionsStore}
  hasActions={true}
  displaySearchInput
  searchPlaceholder="Search investor and email"
>
  <DropDownMenu {companyId} slot="actions" />
</AgGridTable>
