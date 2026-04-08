<script lang="ts">
  import LookerEmbed from '../LookerEmbed.svelte';
  import type {
    DashboardCallback,
    DealMakerEventCallback,
  } from './CompassWrapper.svelte';

  export let embedUrl: string;
  export let onDashboardReady: DashboardCallback | null = null;
  export let onDealMakerEvent: DealMakerEventCallback | null = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let embedSDK: any = null;
</script>

<div data-testid="dashboard" class="w-full h-full">
  <LookerEmbed {embedUrl} {onDashboardReady} {onDealMakerEvent} {embedSDK} />
</div>
