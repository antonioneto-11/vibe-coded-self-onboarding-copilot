<script lang="ts">
  import {
    detailsStore,
    ingestionsStore,
  } from 'Store/engage/issuer/CompanyIngestionsStore';
  import type {CompanyIngestionObject} from 'Store/engage/issuer/CompanyIngestionsStore';
  import Table from 'Components/Common/Table/Table.svelte';
  import Refresh from 'Components/Common/icons/refresh.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';

  export let activeTabValue: string = 'upload';

  let isRefreshing: boolean = false;
  const refreshTable = async (): Promise<void> => {
    isRefreshing = true;
    await ingestionsStore.getAllIngestions();
    isRefreshing = false;
  };
  const headers = [
    {name: 'Date'},
    {name: 'Deal'},
    {name: 'Filename'},
    {name: 'Status'},
    {name: 'Pages'},
    {name: 'Details'},
  ];
  const pretiffyDate = (createdAt: string): string => {
    const event = new Date(createdAt);
    return event.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
    });
  };
  const dealInformation = (ingestion: CompanyIngestionObject): string =>
    `${ingestion.deal_id}: ${ingestion.deal_name.slice(0, 18)}`;

  const handleDetails = async (id: number): Promise<void> => {
    await detailsStore.getDetails(id);
    activeTabValue = 'details';
  };
</script>

<div
  class="btn-link refresh-icon"
  class:fa-spin={isRefreshing}
  on:click={refreshTable}
  on:keydown={refreshTable}
  role="button"
  tabindex="0"
>
  <Refresh />
</div>
<Table {headers}>
  {#each $ingestionsStore.ingestions as ingestion}
    <tr>
      <td>
        {pretiffyDate(ingestion.created_at)}
      </td>
      <td>
        {dealInformation(ingestion)}
      </td>
      <td>
        <a href={ingestion.file_url} target="_blank">
          {ingestion.file_name.slice(0, 15)}
        </a>
      </td>
      <td>
        {ingestion.status.slice(0, 30)}
        {#if ingestion.status.length > 30}
          <Tooltip tooltipText={ingestion.status}>
            <i class="fas fa-info-circle tooltip-icon" />
          </Tooltip>
        {/if}
      </td>
      <td>
        {ingestion.pages || 0}
      </td>
      <td>
        <div
          class="btn btn-link"
          data-testid="detailsBtn"
          on:click={() => handleDetails(ingestion.id)}
          on:keydown={() => handleDetails(ingestion.id)}
          role="button"
          tabindex="0"
        >
          Details
        </div>
      </td>
    </tr>
  {/each}
</Table>

<style>
  .refresh-icon {
    width: 1rem;
    height: 1rem;
    position: relative;
    float: right;
  }
</style>
