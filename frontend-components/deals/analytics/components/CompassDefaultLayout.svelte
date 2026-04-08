<script lang="ts">
  import Card from 'Catalyst/components/Card/Card.svelte';
  import AnalyticsFrame from 'Components/deals/analytics/components/AnalyticsFrame.svelte';
  import type {
    DashboardCallback,
    DealMakerEventCallback,
    ReinitializeSdkCallback,
  } from 'Components/deals/analytics/components/CompassWrapper.svelte';
  import Dashboard from 'Components/deals/analytics/components/Dashboard.svelte';
  import type {
    AnalyticsResponseV2,
    Dashboard as DashboardType,
  } from 'Utility/deals/getAnalytics';

  // Props passed down to the frame
  export let hideNavigation: boolean = false;
  export let lookerSDKReady: boolean = false;
  export let currentTabData: DashboardType = null;
  export let analyticsObject: AnalyticsResponseV2 | null = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let embedSDK: any = null;
  export let onDealMakerEvent: DealMakerEventCallback | null = null;
  export let onDrawerDashboardReady: DashboardCallback | null = null;
  export let hideDrawer: boolean = true;
  export let drawerEmbedUrl: string = '';
  export let closeDrawer: (() => void) | null = null;
  export let currentTab: string = '';

  // Props specific to this layout
  export let onDashboardReady: DashboardCallback | null = null;

  // Accepted for API consistency with other layouts
  export let reinitializeSdk: ReinitializeSdkCallback | null = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let dashboardInstance: any = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let layoutMetadata: any = null;

  void reinitializeSdk;
  void dashboardInstance;
  void layoutMetadata;
</script>

<AnalyticsFrame
  {hideNavigation}
  {lookerSDKReady}
  {currentTabData}
  {analyticsObject}
  {embedSDK}
  {onDealMakerEvent}
  {onDrawerDashboardReady}
  {hideDrawer}
  {drawerEmbedUrl}
  {closeDrawer}
  bind:currentTab
>
  <Card
    class="dashboard-items flex-1 min-w-0"
    data-testid="compass-default-layout"
  >
    {#if lookerSDKReady && currentTabData}
      <Dashboard
        embedUrl={currentTabData.embedUrl}
        {onDashboardReady}
        {onDealMakerEvent}
        {embedSDK}
      />
    {/if}
  </Card>
</AnalyticsFrame>
