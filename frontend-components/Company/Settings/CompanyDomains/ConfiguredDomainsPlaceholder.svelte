<script lang="ts">
  import Table from 'Components/Company/Settings/CompanyDomains/Table/Table.svelte';
  import Row from 'Components/Company/Settings/CompanyDomains/Table/Row.svelte';

  export let defaultDomain: string;
</script>

<div data-testid="configured-domains-placeholder">
  <Table>
    <svelte:fragment slot="header">
      <tr>
        <th>Domain</th>
        <th>DNS status</th>
        <th>SSL status</th>
      </tr>
    </svelte:fragment>
    <svelte:fragment slot="body">
      <Row domain={defaultDomain} isDNSConnected isSSLEnabled />
    </svelte:fragment>
  </Table>
</div>
