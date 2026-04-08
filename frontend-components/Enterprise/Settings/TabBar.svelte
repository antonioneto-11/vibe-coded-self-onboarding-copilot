<script lang="ts">
  import Tabs from 'Components/Common/Tabs/TabNav.svelte';
  import GeneralSettings from 'Components/Enterprise/Settings/General/GeneralSettings.svelte';
  import TeamSettings from 'Components/Enterprise/Settings/views/TeamSettings.svelte';
  import NewTeamSettings from 'Components/Enterprise/Settings/views/NewTeamSettings.svelte';
  import type {TabItem} from 'Store/companiesStore';
  import {newStyleStore} from 'Store/newStyleStore';
  import {membersCountStore} from 'Store/enterpriseStore';

  const tabItems: Array<TabItem> = [
    {label: 'General', value: 'general'},
    {label: 'Team', value: 'team', badge: $membersCountStore},
  ];

  const urlParams = new URLSearchParams(window.location.search);
  const urlParamsTab = urlParams.get('subtab');

  let activeTab = urlParamsTab || tabItems[0].value;

  $: tabComponents = {
    general: GeneralSettings,
    team: $newStyleStore ? NewTeamSettings : TeamSettings,
  };
</script>

<div class:new-style={$newStyleStore} data-testid="tab-bar">
  <Tabs bind:activeTabValue={activeTab} items={tabItems} fullWidth={true} />
  <div
    class="enterprise-settings-content"
    style={!$newStyleStore ? 'margin-top: 1rem;' : ''}
    data-testid="tab-content"
  >
    <div
      class:content={$newStyleStore}
      class:h-full={$newStyleStore}
      data-testid="{activeTab}-tab-content"
    >
      {#if tabComponents[activeTab]}
        <svelte:component this={tabComponents[activeTab]} />
      {/if}
    </div>
  </div>
</div>

<style lang="postcss">
  .content {
    padding: var(--6, 1.5rem);
    align-items: flex-start;
    gap: var(--6, 1.5rem);
    align-self: stretch;
    border-radius: 1rem;
    border: 1px solid var(--Gray-200, #eaecf0);
  }

  .h-full {
    height: 100%;
  }

  ::-webkit-scrollbar {
    -webkit-appearance: none;
    width: 0.75rem;
    height: 0.75rem;
  }
  ::-webkit-scrollbar-thumb {
    border-radius: 999px;
    background-color: #3f435024;
    border: 2px solid #ffffff;
  }

  .new-style {
    display: flex;
    height: inherit;
  }

  .enterprise-settings-content {
    overflow-y: auto;
    width: 100%;

    & :global(.header-buttons) {
      display: flex;

      & :global(.btn:first-child) {
        margin-right: 0.315rem;
      }
    }

    & :global(.single-row) {
      align-items: center !important;
    }
  }
</style>
