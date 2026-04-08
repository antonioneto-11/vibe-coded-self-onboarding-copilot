<script lang="ts">
  import {analyticsStore} from 'Store/dealsStore';
  import type {AnalyticsObjects} from 'Store/enterpriseStore';
  import ButtonListMenu from 'Components/Common/Menu/ButtonListMenu.svelte';
  import Iframe from 'Components/deals/analytics/CompassIframe.svelte';
  import {onMount} from 'svelte';
  import {isMenuAvailable} from 'Components/Common/SideNavigationMenu/menuAvailability/menuAvailabilityStore';

  let analyticsObject: AnalyticsObjects;

  let currentTab: string = window.location.hash.slice(1) || '';
  let embedUrl: string = '';

  const getAnalytics = async (tab: string | null) => {
    const data = await analyticsStore.getAnalytics(tab);
    analyticsObject = data.dashboard_embed_url_object as AnalyticsObjects;
  };

  onMount(() => {
    getAnalytics(currentTab || null).then(() => {
      currentTab = Object.keys(analyticsObject)[0];
    });

    const handleHashChange = () => {
      currentTab = window.location.hash.slice(1);
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  });

  $: {
    if (analyticsObject && currentTab) {
      embedUrl = analyticsObject[currentTab]?.embedUrl;
    }
  }

  $: if (currentTab) getAnalytics(currentTab);
</script>

<div class="analytics-container small-screen">
  {#if !$isMenuAvailable}
    <div class="analytics-menu" data-testid="analytics-menu">
      <ButtonListMenu bind:currentTab menuObject={analyticsObject} />
    </div>
  {/if}
  <div class="iframe-container small-screen" data-testid="iframe-container">
    <Iframe {embedUrl} legacyIframe />
  </div>
</div>

<style lang="postcss">
  .analytics-container {
    display: flex;
    justify-content: left;
  }

  .analytics-menu {
    max-width: 20rem;
    min-width: 15rem;
    margin: 1rem 1rem 0rem 0rem;
  }

  .iframe-container {
    flex: 1;
  }

  @media only screen and (max-width: 700px) {
    /* For mobile phones: */
    [class*='small-screen'] {
      flex-direction: column;
    }
  }
</style>
