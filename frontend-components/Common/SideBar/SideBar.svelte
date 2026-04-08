<script lang="ts">
  import {onMount} from 'svelte';
  import Panel from './Panel.svelte';
  import type {
    SideBarItem,
    OrganizationSideBarParams,
  } from 'Store/organizationDashboardStore';
  import {progressIndicators} from 'Store/companiesStore';

  export let items: SideBarItem[] = [];
  export let organizationSideBarParams: OrganizationSideBarParams;
  export let currentTab: string;
  let progress: number = 0;
  let sidebarOpen: boolean = false;

  onMount(async () => {
    if (organizationSideBarParams.type === 'Company') {
      await progressIndicators.getProgress();
    }
  });

  $: progress = $progressIndicators?.progressRate;
</script>

<div data-testid="sidebar" class="sidebar-container">
  <Panel
    bind:activeTabValue={currentTab}
    bind:sidebarOpen
    {items}
    {organizationSideBarParams}
    {progress}
  />
  <div
    class="tab-content"
    class:is-open={sidebarOpen}
    data-testid="tab-content"
  >
    <slot />
  </div>
</div>

<style lang="postcss">
  .sidebar-container {
    position: relative;
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .tab-content {
    padding: 2rem;
    height: 90vh;
    overflow-y: auto;
    width: 100%;

    @media screen and (min-width: 768px) {
      margin-left: 1rem;

      &.is-open {
        margin-left: 2rem;
      }
    }

    @media screen and (min-width: 992px) {
      margin-left: 0;
    }
  }

  @media screen and (min-width: 600px) {
    .sidebar-container {
      flex-direction: row;
    }
  }
</style>
