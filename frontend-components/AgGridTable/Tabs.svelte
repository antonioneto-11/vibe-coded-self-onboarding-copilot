<script lang="ts">
  import {TabItem} from 'Catalyst/components/TabItem';
  import {Tabs} from 'Catalyst/components/Tabs';
  import type {TabItem as TabItemType} from 'Utility/agGridTable/types';

  export let tabItems: TabItemType[];
  export let currentTab: TabItemType;

  const handleTabItemClick = (tab: TabItemType) => {
    currentTab = tab;
  };

  $: isTabSelected = (tab: TabItemType) => currentTab.title === tab.title;
</script>

<div
  class="flex flex-col md:flex-row justify-between items-start md:items-center my-4"
  data-testid="tabs"
>
  <Tabs class="bg-gray-100 border border-gray-200 p-1 flex-shrink-0 h-12">
    {#each tabItems as tabItem}
      <TabItem
        class="border rounded-full transition-colors duration-100 {isTabSelected(
          tabItem
        )
          ? 'border-gray-200'
          : 'border-transparent'}"
        title={tabItem.title}
        selected={isTabSelected(tabItem)}
        on:click={() => handleTabItemClick(tabItem)}
      />
    {/each}
  </Tabs>
</div>
