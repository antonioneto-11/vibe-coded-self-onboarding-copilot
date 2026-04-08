<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Drawer from 'Catalyst/components/Drawer/Drawer.svelte';
  import type {Action} from 'svelte/action';
  import LookerEmbed from '../LookerEmbed.svelte';
  import type {
    DashboardCallback,
    DealMakerEventCallback,
  } from './CompassWrapper.svelte';

  export let hideDrawer: boolean;
  export let drawerEmbedUrl: string;

  export let action: Action;
  export let closeDrawer: () => void;

  export let onDealMakerEvent: DealMakerEventCallback | null = null;
  export let onDrawerDashboardReady: DashboardCallback | null = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let embedSDK: any = null;
</script>

<div class={hideDrawer ? 'hidden' : ''} data-testid="compass-drawer" use:action>
  <Drawer placement="right" backdrop={false} closeButton={false} hidden={false}>
    <div slot="header" class="flex justify-between items-center">
      <Button
        label="Back"
        leadingIcon="chevron_left"
        style="text"
        on:click={closeDrawer}
        data-testid="back-button"
      />
    </div>
    <div>
      {#if drawerEmbedUrl}
        <LookerEmbed
          embedUrl={drawerEmbedUrl}
          class="h-[calc(100vh-3.75rem-1px)]"
          onDashboardReady={onDrawerDashboardReady}
          {onDealMakerEvent}
          {embedSDK}
        />
      {/if}
    </div>
  </Drawer>
</div>
