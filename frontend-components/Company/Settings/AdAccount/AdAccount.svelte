<script lang="ts">
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import AccountTable from 'Components/Company/Settings/AdAccount/AccountTable.svelte';
  import IframeContainer from 'Components/Company/Settings/AdAccount/IframeContainer.svelte';
  import TabContainer from 'Components/Company/Settings/AdAccount/TabContainer.svelte';
  import {companyFlags} from 'Store/companiesStore';

  const iframeUrl = $companyFlags.adAccount;
  const tabs = [
    {key: 'accounts', label: 'Ad Accounts'},
    {key: 'add', label: 'Add Advertising Account'},
  ];

  let activeTab = 'accounts';
  let loading = false;
  let iframeLoaded = false;

  $: showIframe = activeTab === 'add';

  const handleTabChange = (event: CustomEvent<{tabKey: string}>) => {
    activeTab = event.detail.tabKey;
  };
</script>

{#if iframeUrl}
  <CatalystApp>
    <TabContainer {tabs} {activeTab} on:tabChange={handleTabChange} />
    <div class:hidden={showIframe}>
      <AccountTable bind:activeTab />
    </div>
    <div class:hidden={!showIframe}>
      <IframeContainer
        {iframeUrl}
        bind:loading
        bind:iframeLoaded
        shouldAutoLoad={showIframe}
      />
    </div>
  </CatalystApp>
{/if}
