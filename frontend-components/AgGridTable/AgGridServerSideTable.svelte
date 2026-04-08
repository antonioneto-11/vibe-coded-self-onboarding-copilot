<script lang="ts">
  import type {
    CellClickedEvent,
    ColDef,
    GridApi,
    IServerSideDatasource,
    RowSelectedEvent,
  } from 'ag-grid-community';
  import type {
    IGroupCellRendererParams,
    IsServerSideGroupOpenByDefaultParams,
  } from 'ag-grid-enterprise';
  import Table from 'Catalyst/components/Table/Table.svelte';
  import {createEventDispatcher} from 'svelte';
  import type {ServerSideTableConfig} from 'Utility/agGridTable/serverSideConfig';
  import {
    createServerSideConfig,
    DEFAULT_SERVER_SIDE_CONFIG,
  } from 'Utility/agGridTable/serverSideConfig';

  // Core table configuration
  export let columnDefs: ColDef[];
  export let datasource: IServerSideDatasource;

  // Selection configuration
  export let disableRowSelection: boolean = false;
  export let multiRowSelection: boolean = false;
  export let disableHeaderCheckbox: boolean = false;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let getRowId: ((params: any) => string) | undefined = undefined;

  // Server-side configuration (can be overridden)
  export let serverSideConfig: Partial<ServerSideTableConfig> =
    DEFAULT_SERVER_SIDE_CONFIG;

  // Row grouping configuration
  export let enableRowGrouping: boolean = false;
  export let autoGroupColumnDef: ColDef | undefined = undefined;
  export let groupRowRendererParams: IGroupCellRendererParams | undefined =
    undefined;

  export let expandAllGroups: boolean = false;
  export let expandFirstNGroups: number = 0;
  // When true, groups will be expanded as they scroll into view
  export let expandGroupsOnScroll: boolean = false;

  // Track how many groups we've expanded (for expandFirstNGroups)
  let groupsExpandedCount = 0;
  let prevDatasource: IServerSideDatasource | null = null;

  // Reset counters when datasource changes (e.g., new filters applied)
  $: if (datasource !== prevDatasource) {
    groupsExpandedCount = 0;
    prevDatasource = datasource;
  }

  const groupOpenByDefault = (params: IsServerSideGroupOpenByDefaultParams) => {
    // Only expand top-level groups (level 0)
    if (params.rowNode.level !== 0) {
      return false;
    }

    // When expandGroupsOnScroll is enabled, expand all top-level groups by default
    // AG Grid will call this callback as groups are loaded (including during scroll)
    if (expandGroupsOnScroll) {
      return true;
    }

    if (expandAllGroups) {
      return true;
    }

    // Counter-based approach: expand first N groups
    if (expandFirstNGroups > 0 && groupsExpandedCount < expandFirstNGroups) {
      groupsExpandedCount++;
      return true;
    }

    return false;
  };

  let table: Table;

  const config = createServerSideConfig(serverSideConfig);

  const dispatch = createEventDispatcher();

  const onRowSelected = (event: CustomEvent<RowSelectedEvent>) => {
    dispatch('rowSelected', event.detail);
  };

  const onCellClicked = (event: CustomEvent<CellClickedEvent>) => {
    dispatch('cellClicked', event.detail);
  };

  export const getApi = (): GridApi | undefined => {
    return table?.getApi();
  };

  export const refreshServerSide = (
    route?: string[],
    purge: boolean = false
  ) => {
    table?.refreshServerSide(route, purge);
  };

  export const getServerSideSelectionState = () => {
    return table?.getServerSideSelectionState();
  };

  export const selectRowsByFieldValue = (
    fieldName: string,
    values: string[]
  ) => {
    table?.selectRowsByFieldValue(fieldName, values);
  };

  export const getRowNodeById = (rowId: string | number) => {
    return table?.getRowNodeById(rowId);
  };
</script>

<div class="flex flex-col h-full" {...$$restProps}>
  <slot name="mandatoryFilters" />
  <div class="flex flex-row flex-1">
    <Table
      bind:this={table}
      {columnDefs}
      {datasource}
      {disableRowSelection}
      {multiRowSelection}
      {disableHeaderCheckbox}
      {getRowId}
      {enableRowGrouping}
      {autoGroupColumnDef}
      {groupRowRendererParams}
      isServerSideGroupOpenByDefault={groupOpenByDefault}
      serverSideConfig={config}
      on:rowSelected={onRowSelected}
      on:cellClicked={onCellClicked}
      on:firstDataRendered
      on:gridReady
    />
  </div>
</div>
