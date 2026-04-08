<script lang="ts">
  import Sidebar from 'Catalyst/components/Sidebar/Sidebar.svelte';
  import SidebarItem from 'Catalyst/components/SidebarItem/SidebarItem.svelte';
  import type {AnalyticsResponseV2} from 'Utility/deals/getAnalytics';

  export let analyticsObject: AnalyticsResponseV2;
  export let currentTab: string;
</script>

<div class="w-48 flex-shrink-0" data-testid="sidebar">
  <Sidebar>
    {#each Object.entries(analyticsObject) as [key, value]}
      <SidebarItem
        class="w-full"
        label={value.title}
        href={`#${key}`}
        selected={currentTab === key}
      />
    {/each}
  </Sidebar>
</div>
