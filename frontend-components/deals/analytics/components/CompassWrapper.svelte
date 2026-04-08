<script lang="ts" context="module">
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export type DashboardCallback = (dashboard: any) => void;
  export type DealMakerEventCallback = (
    eventType: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    eventData: any
  ) => void;
  export type ReinitializeSdkCallback = () => Promise<void>;
</script>

<script lang="ts">
  import {getEmbedSDK, LookerEmbedExSDK} from '@looker/embed-sdk';
  import CompassDefaultLayout from 'Components/deals/analytics/components/CompassDefaultLayout.svelte';
  import DealForecastingLayout from 'Components/deals/analytics/DealForecasting/DealForecastingLayout.svelte';
  import {analyticsStore} from 'Store/dealsStore';
  import {onDestroy, onMount} from 'svelte';
  import authManager from 'Utility/authManager';
  import {getDealIdFromUrl} from 'Utility/url';

  // DealMaker Event Types
  interface DrawerEvent {
    type: 'drawer';
    slug: string;
  }

  interface NavigateEvent {
    type: 'navigate';
    dashboardKey: string;
  }

  type DealMakerEvent = DrawerEvent | NavigateEvent;

  export let hideNavigation = false;
  export let dashboard_key: string;
  export let lookerHost: string;
  export let lookerEmbedBasePath: string;

  const getDashboard = (tab: string) => {
    analyticsStore.getAnalytics(tab);
  };

  let lookerSDKReady = false;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let embedSDK: any = null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let dashboardInstance: any = null;

  // Drawer state
  let hideDrawer = true;
  let drawerEmbedUrl = '';
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let drawerDashboard: any = null;

  // Clean up dashboard instances
  const cleanupDashboardInstances = () => {
    dashboardInstance = null;
    drawerDashboard = null; // Clear drawer dashboard reference
  };

  // Helper function to create typed events from raw data
  const createDealMakerEvent = (
    eventType: string,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    eventData: any
  ): DealMakerEvent | null => {
    switch (eventType) {
      case 'drawer':
        return {type: 'drawer', slug: eventData as string};
      case 'navigate':
        return {type: 'navigate', dashboardKey: eventData as string};
      default:
        console.warn('Unknown DealMaker event type:', eventType);
        return null;
    }
  };

  // Enhanced callback to track dashboard connection instances with updateFilters method
  const onDashboardReady: DashboardCallback = dashboard => {
    dashboardInstance = dashboard;
  };

  // Enhanced callback specifically for drawer dashboard
  const onDrawerDashboardReady: DashboardCallback = dashboard => {
    drawerDashboard = dashboard;
  };

  // Send noop loadUrl to all dashboard instances
  const sendNoopToAllDashboards = async () => {
    const anchor = '#noop';
    const allDashboards = [];
    if (dashboardInstance) {
      allDashboards.push(dashboardInstance);
    }
    if (drawerDashboard) {
      allDashboards.push(drawerDashboard);
    }

    for (const dashboard of allDashboards) {
      try {
        const urlWithAnchor = `${dashboard._currentPathname}?theme=Embeds${anchor}`;
        await dashboard.loadUrl({url: urlWithAnchor});
      } catch (err) {
        console.error('Failed to send loadUrl to dashboard:', err);
      }
    }
  };

  // Handle drawer event
  const handleDrawerEvent = async (event: DrawerEvent) => {
    const slug = event.slug;

    const newEmbedUrl = `${lookerEmbedBasePath}${slug}`;

    if (!drawerDashboard) {
      // First time opening drawer - set initial embedUrl
      drawerEmbedUrl = newEmbedUrl;
      hideDrawer = false;
    } else {
      // Dashboard already exists - use loadDashboard
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      drawerDashboard.loadDashboard(slug, false).catch((err: any) => {
        console.error('Failed to load dashboard in drawer:', err);
      });
      hideDrawer = false;
    }
  };

  // Handle navigate event
  const handleNavigateEvent = async (event: NavigateEvent) => {
    const dashboardKey = event.dashboardKey;

    // Find the URL for this dashboard key from analytics data
    const dashboardData = analyticsObject[dashboardKey];
    if (dashboardData && dashboardData.url) {
      const targetUrl = dashboardData.url;

      if (targetUrl) {
        if (hideNavigation) {
          // Full page navigation for unified_issuer_nav enabled (hideNavigation = true)
          window.location.href = targetUrl;
        } else {
          // Hash-based navigation for unified_issuer_nav disabled (hideNavigation = false)
          window.location.hash = dashboardKey;
        }
      }
    }
  };

  // Custom DealMaker event handler - converts raw data to typed events
  const onDealMakerEvent: DealMakerEventCallback = async (
    eventType,
    eventData
  ) => {
    const event = createDealMakerEvent(eventType, eventData);
    if (!event) return;

    // Handle events using pattern matching
    switch (event.type) {
      case 'drawer':
        await handleDrawerEvent(event);
        break;
      case 'navigate':
        await handleNavigateEvent(event);
        break;
    }

    // Send noop to all dashboards after processing the event
    await sendNoopToAllDashboards();
  };

  const closeDrawer = () => {
    hideDrawer = true;
  };

  const initializeLookerSDK = async (forceNewInstance = false) => {
    try {
      const accessToken = await authManager.getAccessToken();
      const dealId = getDealIdFromUrl();

      // Create new SDK instance if forced, otherwise use singleton
      embedSDK = forceNewInstance
        ? getEmbedSDK(new LookerEmbedExSDK())
        : getEmbedSDK();

      embedSDK.init(lookerHost, {
        url: `/api/deals/${dealId}/compass_sso`,
        headers: [
          {name: 'Authorization', value: `Bearer ${accessToken.access_token}`},
          {name: 'Accept', value: 'application/vnd.dealmaker-v1+json'},
        ],
        params: [],
      });

      lookerSDKReady = true;
    } catch (error) {
      console.error('Failed to initialize Looker SDK:', error);
    }
  };

  // Reinitialize SDK with fresh instance for dashboard switching
  // Per Looker docs: getEmbedSDK(new LookerEmbedExSDK()).init(...)
  const reinitializeSdk: ReinitializeSdkCallback = async () => {
    await initializeLookerSDK(true);
  };

  let currentTab: string = '';

  onMount(async () => {
    // Clean up any existing instances when component mounts
    cleanupDashboardInstances();

    await initializeLookerSDK();

    // Determine initial tab from URL hash or provided dashboard_key
    let initialTab = window.location.hash.slice(1) || dashboard_key;

    // If no specific tab is determined, make a call without dashboard_key to get available tabs
    if (!initialTab) {
      const response = await analyticsStore.getAnalytics('');
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const dashboardObject = response.dashboard_embed_url_object as any;
      initialTab = Object.keys(dashboardObject)[0];

      if (initialTab && !hideNavigation) {
        window.history.replaceState(null, '', `#${initialTab}`);
      }
    } else {
      // We have a specific tab, fetch its data
      await analyticsStore.getAnalytics(initialTab);
    }

    currentTab = initialTab;
  });

  onDestroy(() => {
    cleanupDashboardInstances();
  });

  const handleHashChange = () => {
    const newTab = window.location.hash.slice(1);
    if (newTab !== currentTab) {
      currentTab = newTab;
      getDashboard(currentTab);
      cleanupDashboardInstances();
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  $: analyticsData = $analyticsStore as any;
  $: currentTabData = analyticsData?.dashboard_embed_url_object?.[currentTab];
  $: layout = currentTabData?.layout;
  $: analyticsObject = analyticsData?.dashboard_embed_url_object || {};

  // Layout Registry
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const LAYOUTS: Record<string, any> = {
    DealForecasting: DealForecastingLayout,
  };

  // Dynamically select the layout component, defaulting to CompassDefaultLayout
  $: LayoutComponent = LAYOUTS[layout?.component] || CompassDefaultLayout;
</script>

<svelte:window
  on:hashchange={handleHashChange}
  on:keydown={e => {
    if (e.key === 'Escape') {
      closeDrawer();
    }
  }}
/>

<svelte:component
  this={LayoutComponent}
  {hideNavigation}
  {lookerSDKReady}
  {embedSDK}
  {onDashboardReady}
  {onDealMakerEvent}
  {currentTabData}
  {analyticsObject}
  {hideDrawer}
  {drawerEmbedUrl}
  {closeDrawer}
  {onDrawerDashboardReady}
  {dashboardInstance}
  {reinitializeSdk}
  layoutMetadata={layout}
  bind:currentTab
/>
