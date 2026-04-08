<script lang="ts">
  import TableItem from './TableItem.svelte';

  import type {
    Application,
    ApiSettingsStore,
  } from 'Store/developer/apiSettingsStore';

  export let application: Application;
  export let entityName: string;
  export let keysStore: ApiSettingsStore;
</script>

{#if entityName === 'Application'}
  <TableItem {application} {entityName} {keysStore} />
{:else}
  <TableItem {application} {entityName} {keysStore}>
    <td>{application.createdBy}</td>
  </TableItem>
{/if}
