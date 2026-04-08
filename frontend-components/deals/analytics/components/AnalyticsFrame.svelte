<script lang="ts">
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import SectionNotice from 'Catalyst/components/SectionNotice/SectionNotice.svelte';
  import {isMenuAvailable} from 'Components/Common/SideNavigationMenu/menuAvailability/menuAvailabilityStore';
  import CompassDrawer from 'Components/deals/analytics/components/CompassDrawer.svelte';
  import CompassMenu from 'Components/deals/analytics/components/CompassMenu.svelte';
  import type {
    DashboardCallback,
    DealMakerEventCallback,
  } from 'Components/deals/analytics/components/CompassWrapper.svelte';
  import {handleClickOutside} from 'Utility/clickOutside';
  import type {
    AnalyticsResponseV2,
    Dashboard as DashboardType,
  } from 'Utility/deals/getAnalytics';

  // Props
  export let hideNavigation: boolean = false;
  export let lookerSDKReady: boolean = false;
  export let analyticsObject: AnalyticsResponseV2 | null = null;
  export let currentTabData: DashboardType = null; // Used for the svelte {#key} block

  // SDK and callback props
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let embedSDK: any = null;
  export let onDealMakerEvent: DealMakerEventCallback | null = null;
  export let onDrawerDashboardReady: DashboardCallback | null = null;

  // Drawer props
  export let hideDrawer: boolean = true;
  export let drawerEmbedUrl: string = '';
  export let closeDrawer: (() => void) | null = null;

  // Bindable props
  export let currentTab: string = '';
</script>

{#key currentTabData}
  <CatalystApp>
    <div class="hidden md:block" data-testid="desktop-view">
      {#if lookerSDKReady}
        <CompassDrawer
          action={node => {
            if (closeDrawer) {
              handleClickOutside(node, closeDrawer);
            }
          }}
          {hideDrawer}
          {drawerEmbedUrl}
          closeDrawer={closeDrawer || (() => {})}
          {onDealMakerEvent}
          {embedSDK}
          {onDrawerDashboardReady}
        />
      {/if}

      <div class="flex gap-4">
        {#if !$isMenuAvailable && !hideNavigation && analyticsObject}
          <CompassMenu {analyticsObject} bind:currentTab />
        {/if}
        <div class="flex flex-col w-full gap-4">
          <slot />
        </div>
      </div>
    </div>
    <div class="block md:hidden" data-testid="mobile-notice">
      <SectionNotice
        class="m-4"
        title="Dashboard unavailable on mobile"
        semantic="info"
      >
        Analytics are currently unavailable on mobile. To view the dashboard,
        please use a laptop or desktop.
      </SectionNotice>
    </div>
  </CatalystApp>
{/key}
