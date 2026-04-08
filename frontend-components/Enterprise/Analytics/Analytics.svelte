<script lang="ts">
  import {onMount} from 'svelte';
  import {
    analyticsObject,
    currentTabStore,
    analyticsStore,
    currentEnterpriseId,
  } from 'Store/enterpriseStore';

  export let dashboardKey: string = null;
  export let enterpriseParams = null;

  onMount(async () => {
    if (dashboardKey && enterpriseParams) {
      currentEnterpriseId.set(enterpriseParams.id);
      currentTabStore.set(dashboardKey);

      await updateAnalytics(dashboardKey);
    }
  });

  const updateAnalytics = async (tab: string | null) => {
    const data = await analyticsStore.getAnalytics(tab);
    analyticsObject.set(data.dashboard_embed_url_object);
  };

  $: embedUrl = $analyticsObject?.[$currentTabStore]?.embedUrl;
</script>

<div data-testid="{$currentTabStore}-container">
  <div class="row">
    <div class="col">
      <iframe data-testid="iframe" title="AnalyticsIframe" src={embedUrl} />
    </div>
  </div>
</div>

<style lang="postcss">
  header > * + * {
    margin-top: 0.25rem !important;
  }

  iframe {
    width: 100%;
    min-height: 100vh;
    border: 1px solid #e5e5e5;
    height: auto;
  }

  .heading {
    color: #101828;
    font-size: 1.875rem; /* 30px */
    font-weight: 500;
    line-height: 1.2666667; /* 38 / 30 */
    margin: 0;
  }

  .description {
    color: #667085;
    font-size: 1rem; /* 16px */
    font-weight: 400;
    line-height: 1.5; /* 24 / 16 */
    margin: 0;
  }

  .content-tab-header {
    margin-bottom: 1.25rem;
  }
</style>
