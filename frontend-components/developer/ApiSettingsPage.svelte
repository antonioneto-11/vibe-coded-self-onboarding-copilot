<script lang="ts">
  import Layout from 'Ui/profile/Layout.svelte';

  import ResultCreateModal from './ApiSettingsPage/ResultCreateModal.svelte';
  import ApplicationTableItem from './ApiSettingsPage/ApplicationTableItem.svelte';
  import KeysTableSection from './ApiSettingsPage/KeysTableSection.svelte';
  import {
    apiSettingsStore,
    enterpriseApiSettingsStore,
    companyApiSettingsStore,
  } from 'Store/developer/apiSettingsStore';

  export let manageEnterprise: boolean;
  export let manageCompany: boolean;
</script>

<Layout title="API settings" iconClass="fal fa-puzzle-piece">
  <KeysTableSection
    title="Application Keys"
    entityName="Application"
    keysStore={apiSettingsStore}
    columns={['Name', 'Last Used', 'Created On', 'Actions']}
    itemComponent={ApplicationTableItem}
  />

  {#if manageEnterprise}
    <KeysTableSection
      title="Enterprise Keys"
      entityName="Enterprise Application"
      keysStore={enterpriseApiSettingsStore}
      columns={['Name', 'Crated By', 'Last Used', 'Created On', 'Actions']}
      itemComponent={ApplicationTableItem}
    />
  {/if}
  {#if manageCompany}
    <KeysTableSection
      title="Company Keys"
      entityName="Company Application"
      keysStore={companyApiSettingsStore}
      columns={['Name', 'Crated By', 'Last Used', 'Created On', 'Actions']}
      itemComponent={ApplicationTableItem}
    />
  {/if}

  <ResultCreateModal />
</Layout>
