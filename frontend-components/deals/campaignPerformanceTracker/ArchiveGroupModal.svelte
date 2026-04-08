<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import type {IServerSideGetRowsParams} from 'ag-grid-community';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import AgGridServerSideTable from 'Components/AgGridTable/AgGridServerSideTable.svelte';
  import {
    createGroupedCampaignsDatasource,
    minimalColumnDefs,
  } from 'Utility/cpt/groupedCampaigns';
  import {buildCellRendererSelector} from 'Utility/agGridTable/buildCellRendererSelector';
  import CampaignNameCell from 'Components/deals/campaignPerformanceTracker/CampaignNameCell.svelte';
  import type {ICellRendererParams} from 'ag-grid-community';

  const dispatch = createEventDispatcher<{
    close: void;
  }>();

  export let open: boolean = false;
  export let dealId: string;
  export let groupId: number;
  export let startDate: string;
  export let endDate: string;
  export let issuerId: string;

  export let onArchive: (winnerId: number) => Promise<void>;

  let isArchiveEnabled = false;
  let isArchiving = false;
  let tableRef: AgGridServerSideTable;

  /**
   * 1. Create the base datasource reactively.
   * This only runs when the modal opens or filters (dealId, dates, etc.) change.
   * Moving this OUTSIDE of getRows prevents the benchmark cache from being cleared
   * on every table interaction (sort/filter/scroll).
   */
  $: baseDatasource =
    open && groupId
      ? createGroupedCampaignsDatasource({
          dealId,
          startDate,
          endDate,
          issuerId,
        })
      : null;

  /**
   * 2. Wrap the base datasource for AG Grid.
   * This object is passed to the component and uses the existing baseDatasource.
   */
  $: datasource =
    baseDatasource && open && groupId
      ? {
          getRows: (params: IServerSideGetRowsParams) => {
            params.request.groupKeys = [String(groupId)];
            baseDatasource.getRows(params);
          },
        }
      : null;

  const handleClose = () => {
    open = false;
    dispatch('close');
    isArchiveEnabled = false;
    isArchiving = false;
  };

  const handleArchive = async () => {
    if (!tableRef || isArchiving) return;
    const api = tableRef.getApi();
    if (!api) return;
    const selectedRows = api.getSelectedRows();

    if (selectedRows.length > 0) {
      const campaignGroupId = selectedRows[0].campaign_group_id;
      if (campaignGroupId) {
        const parsed = parseInt(campaignGroupId, 10);
        if (!Number.isNaN(parsed)) {
          isArchiving = true;
          try {
            await onArchive(parsed);
          } finally {
            isArchiving = false;
          }
        }
      }
    }
  };

  const onRowSelected = () => {
    if (!tableRef) return;
    const api = tableRef.getApi();
    if (!api) return;
    const selectedRows = api.getSelectedRows();
    isArchiveEnabled = selectedRows.length > 0;
  };

  const fieldsToKeep = [
    'group_entity_value',
    'spend',
    'tofu_roas',
    'funded_roas',
  ];

  // Custom cell renderer for group_entity_value that disables preview
  const groupEntityValueCellRendererWithDisabledPreview = (
    params: ICellRendererParams
  ) => {
    return buildCellRendererSelector(params, CampaignNameCell, {
      name: params.data.group_entity_value,
      mediaUrl: params.data.creative_url,
      disablePreview: true,
    });
  };

  $: columnDefs = minimalColumnDefs
    .filter(col => col.field && fieldsToKeep.includes(col.field))
    .map(col => {
      // Override the cellRendererSelector for group_entity_value to disable preview
      if (col.field === 'group_entity_value') {
        return {
          ...col,
          cellRendererSelector: groupEntityValueCellRendererWithDisabledPreview,
        };
      }
      return col;
    });
</script>

<Modal {open} size="lg" title="Archive group" on:close={handleClose}>
  <div slot="body" class="p-4 flex flex-col gap-4">
    <p class="text-sm text-[#4C4C4C]">
      Pick the winner to keep before archiving this group.
    </p>

    <div class="h-[400px] overflow-hidden">
      <AgGridServerSideTable
        bind:this={tableRef}
        {datasource}
        {columnDefs}
        multiRowSelection={false}
        getRowId={params => {
          const campaignGroupId = params.data?.campaign_group_id;
          if (campaignGroupId !== null && campaignGroupId !== '') {
            return String(campaignGroupId);
          }
          console.error(
            'ArchiveGroupModal: Missing or empty campaign_group_id in row data',
            {
              data: params.data,
              hasId: !!params.data?.id,
            }
          );
          return `missing_campaign_group_id_${params.rowIndex ?? 'unknown'}`;
        }}
        on:rowSelected={onRowSelected}
      />
    </div>
  </div>

  <svelte:fragment slot="footer">
    <Button label="Cancel" style="outlined" on:click={handleClose} />
    <Button
      label="Archive Group"
      disabled={!isArchiveEnabled || isArchiving}
      on:click={handleArchive}
    />
  </svelte:fragment>
</Modal>
