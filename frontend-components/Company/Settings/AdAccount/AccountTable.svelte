<script lang="ts">
  import Table from 'Components/Common/DataTable/Table.svelte';
  import {ApiTarget} from 'Types/api';
  import api from 'Utility/api';
  import {camelizeKeys} from 'Utility/commons/transformKeys';
  import {getCompanyIdFromUrl} from 'Utility/url';
  import Spinner from 'Components/Common/Spinner.svelte';

  export let activeTab: string;

  const companyId = getCompanyIdFromUrl();
  let adAccounts: AdAccount[] = [];

  type AdAccount = {
    id: number;
    status: string;
    accessLevel: string;
    type: string;
    name: string;
    message: string;
  };

  $: rows = adAccounts;

  const getAdAccounts = async () => {
    const response = (await api.getJson(
      ApiTarget.V1,
      `companies/${companyId}/settings/ad_accounts`
    )) as AdAccount[];
    adAccounts = await camelizeKeys(response);
    if (adAccounts.length === 0) {
      activeTab = 'add';
    }
  };
</script>

{#await getAdAccounts()}
  <Spinner size="sm" />
{:then}
  <Table {rows} labels={{empty: 'No ad accounts found'}}>
    <svelte:fragment slot="head">
      <thead>
        <tr>
          <th>Type</th>
          <th>Name</th>
          <th>Message</th>
          <th>Status</th>
          <th>Access Level</th>
        </tr>
      </thead>
    </svelte:fragment>

    <svelte:fragment slot="default" let:rows>
      {#each rows as account}
        <tr>
          <td data-label="Type">{account.type}</td>
          <td data-label="Name">{account.name}</td>
          <td data-label="Message">{account.message}</td>
          <td data-label="Status">{account.status}</td>
          <td data-label="Access Level">{account.accessLevel}</td>
        </tr>
      {/each}
    </svelte:fragment>
  </Table>
{/await}
