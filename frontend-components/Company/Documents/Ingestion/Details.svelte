<script lang="ts">
  import {detailsStore} from 'Store/engage/issuer/CompanyIngestionsStore';
  import Table from 'Components/Common/Table/Table.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';

  export let activeTabValue: string = 'upload';

  const headers = [{name: 'Page'}, {name: 'Filename'}, {name: 'Status'}];

  const handleDetails = (): void => {
    activeTabValue = 'progress';
  };
</script>

<button class="btn btn-link" on:click={handleDetails} data-testid="backBtn">
  Back
</button>
<Table {headers}>
  {#each $detailsStore as detail}
    <tr>
      <td>
        {detail.page}
      </td>
      <td>
        <a href={detail.file_url} target="_blank">
          {detail.file_name.slice(0, 40)}
          {#if detail.file_name.length > 40}
            <Tooltip tooltipText={detail.file_name}>
              <i class="fas fa-info-circle tooltip-icon" />
            </Tooltip>
          {/if}
        </a>
      </td>
      <td>
        {detail.status.slice(0, 50)}
        {#if detail.status.length > 50}
          <Tooltip tooltipText={detail.status}>
            <i class="fas fa-info-circle tooltip-icon" />
          </Tooltip>
        {/if}
      </td>
    </tr>
  {/each}
</Table>
