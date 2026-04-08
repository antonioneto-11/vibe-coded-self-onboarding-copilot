<script lang="ts">
  import {
    TableContextProvider,
    BaseTable,
  } from 'Catalyst/components/Table/ContextComponents';
  import type {IServerSideDatasource, ColDef} from 'ag-grid-community';
  import type {ServerSideTableConfig} from 'Utility/agGridTable/serverSideConfig';
  import SortBridge from './SortBridge.svelte';

  export let datasource: IServerSideDatasource | undefined = undefined;
  export let columnDefs: ColDef[] = [];
  export let dimensionField: string = '';
  export let onSortChanged:
    | ((sort: {colId: string; sort: string} | null) => void)
    | undefined = undefined;

  /**
   * All report rows are returned in a single backend response (no pagination),
   * so we use a large cacheBlockSize to ensure AG Grid requests all rows in
   * one block. The datasource sets rowCount in params.success, so AG Grid
   * knows the total and won't request additional blocks.
   */
  const serverSideConfig: ServerSideTableConfig = {
    cacheBlockSize: 100_000,
    maxConcurrentDatasourceRequests: 1,
  };
</script>

<div class="h-full min-h-0 flex flex-col gap-2 flex-1">
  <TableContextProvider
    {columnDefs}
    {datasource}
    {serverSideConfig}
    getRowId={params =>
      String(params.data?.[dimensionField] ?? params.data?.id)}
  >
    <SortBridge {onSortChanged} />
    <div class="flex flex-1 min-h-0">
      <BaseTable />
    </div>
  </TableContextProvider>
</div>
