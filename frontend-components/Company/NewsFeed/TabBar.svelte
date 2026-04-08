<script lang="ts">
  import Tabs from 'Components/Common/Tabs/TabNav.svelte';
  import type {TabItem} from 'Store/companiesStore';
  import Content from 'Components/Company/NewsFeed/Tabs/Content.svelte';
  import {communicationsStore} from 'Store/engage/issuer/CompanyCommunicationsStore';

  export let forceOldStyle = false;

  const urlParams = new URLSearchParams(window.location.search);
  const isTab = urlParams.get('tab') ? urlParams.get('tab') : 'Published';

  let tabItems: Array<TabItem> = [
    {label: 'Published', value: 'published'},
    {label: 'Drafts', value: 'drafts'},
    {label: 'Scheduled', value: 'scheduled'},
  ];

  let selectedTab = tabItems.find(element => element.label === isTab)
    ? tabItems.find(element => element.label === isTab).value
    : tabItems[0].value;

  $: {
    if (typeof $communicationsStore !== 'undefined') {
      tabItems.map(obj => {
        if (obj.value === 'drafts') {
          tabItems[1].badge = $communicationsStore.countDraft;
        } else if (obj.value === 'scheduled') {
          tabItems[2].badge = $communicationsStore.countScheduled;
        }
      });
    }
  }
</script>

<div>
  <Tabs
    bind:activeTabValue={selectedTab}
    bind:items={tabItems}
    fullWidth={true}
    {forceOldStyle}
  />
  <div class="company-content" data-testid="company-content">
    {#if selectedTab === 'published'}
      <Content communicationState={'shared'} />
    {:else if selectedTab === 'drafts'}
      <Content communicationState={'draft'} />
    {:else if selectedTab === 'scheduled'}
      <Content communicationState={'scheduled'} />
    {/if}
  </div>
</div>
