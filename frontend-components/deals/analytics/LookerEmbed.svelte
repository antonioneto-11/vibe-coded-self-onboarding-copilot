<!--
@component This component uses the Looker Embed SDK for embedding Looker dashboards.

@prop embedUrl: string - The embed path for the Looker dashboard (e.g., "/embed/dashboards/123").
@prop classNames: string - The class names to apply to the embed container.
@prop onDashboardReady: function - Callback when dashboard is ready, receives dashboard instance.
@prop onDealMakerEvent: function - Custom DealMaker event handler for business logic events.
@prop embedSDK: object - The initialized Looker Embed SDK instance.
-->
<script lang="ts">
  import {onDestroy, onMount, tick} from 'svelte';
  import type {
    DashboardCallback,
    DealMakerEventCallback,
  } from './components/CompassWrapper.svelte';

  export let embedUrl: string = '';
  export let onDashboardReady: DashboardCallback | null = null; // Callback for dashboard instance
  export let onDealMakerEvent: DealMakerEventCallback | null = null; // Custom DealMaker event handler
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let embedSDK: any = null; // The initialized SDK instance from parent
  let classNames: string = '';
  export {classNames as class};

  let embedContainer: HTMLDivElement;
  let error: string | null = null;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let dashboard: any = null;
  let initializing: boolean = false;

  const initializeLookerEmbed = async () => {
    if (
      !embedUrl ||
      !embedContainer ||
      dashboard ||
      !embedSDK ||
      initializing
    ) {
      return;
    }

    initializing = true;

    try {
      error = null;

      // Use the initialized SDK instance from parent with the embed path
      const dashboardBuilder = embedSDK
        .createDashboardWithUrl(embedUrl)
        .appendTo(embedContainer)
        .withDynamicIFrameHeight()
        .withTheme('Embeds')
        .on('page:changed', event => {
          if (event.page && event.page.url) {
            try {
              const url = new URL(event.page.url, 'https://example.com'); // Use base URL for relative URLs
              const hash = url.hash.substring(1); // Remove the # from hash

              if (hash.startsWith('dm_event_')) {
                const eventPattern = hash.replace('dm_event_', '');
                const [eventType, eventData] = eventPattern.split('__');

                if (eventType && eventData && onDealMakerEvent) {
                  onDealMakerEvent(eventType, eventData);
                }
              }
            } catch (error) {
              console.error('Error parsing page URL:', error);
            }
          }

          return {cancel: true};
        })
        .build();

      // Connect and get the actual dashboard connection object
      dashboard = await dashboardBuilder.connect();

      // Notify parent component that dashboard is ready
      if (onDashboardReady) {
        onDashboardReady(dashboard);
      }
    } catch (err) {
      console.error('Failed to initialize Looker embed:', err);
      error = 'Failed to load dashboard. Please try again.';
    } finally {
      initializing = false;
    }
  };

  const cleanup = () => {
    dashboard = null;
    initializing = false;
  };

  onMount(async () => {
    await tick();
    if (embedSDK && embedUrl && embedContainer && !dashboard) {
      initializeLookerEmbed();
    }
  });

  onDestroy(() => {
    cleanup();
  });

  $: if (embedSDK && embedUrl && embedContainer && !dashboard) {
    if (
      typeof document !== 'undefined' &&
      embedContainer &&
      document.body.contains(embedContainer)
    ) {
      initializeLookerEmbed();
    }
  }
</script>

<div data-testid="looker-embed-container" class={classNames}>
  {#if error}
    <div
      class="flex items-center justify-center h-full bg-gray-50 border border-gray-200 rounded"
    >
      <div class="text-center p-4">
        <p class="text-red-600 font-medium">Error loading dashboard</p>
        <p class="text-gray-600 text-sm mt-1">{error}</p>
        <button
          class="mt-3 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          on:click={() => initializeLookerEmbed()}
        >
          Retry
        </button>
      </div>
    </div>
  {/if}

  <div
    bind:this={embedContainer}
    data-testid="looker-embed"
    class="w-full"
    class:hidden={error}
  />
</div>

<style lang="postcss">
  /* Match CompassIframe.svelte styling approach */
  :global([data-testid='looker-embed'] iframe) {
    width: 100%;
    border: none;
  }
</style>
