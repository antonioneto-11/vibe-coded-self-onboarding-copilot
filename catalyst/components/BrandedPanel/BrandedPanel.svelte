<script lang="ts">
  import {getContext} from 'svelte';
  import type {Writable} from 'svelte/store';
  import {type BrandedPanelProps, brandedPanelTvProps} from '.';
  import {
    type Background,
    getBackgroundLightness,
  } from 'Catalyst/utility/theme';
  import DMPoweredLogoLight from 'Components/Common/icons/DMPoweredLogoLight.svelte';
  import DMPoweredLogoDark from 'Components/Common/icons/DMPoweredLogoDark.svelte';

  export let showPoweredByDealmaker: BrandedPanelProps['showPoweredByDealmaker'];

  $: brandedPanelTvSlots = brandedPanelTvProps({hideHeader: !$$slots.header});

  const backgroundColor = getContext<Writable<Background>>('backgroundColor');

  $: backgroundLightness = getBackgroundLightness($backgroundColor || 'light');
</script>

<div class={brandedPanelTvSlots.base()} data-testid="branded-panel">
  {#if $$slots.header}
    <div
      class={brandedPanelTvSlots.header()}
      data-testid="branded-panel-header"
    >
      <div class={brandedPanelTvSlots.headerContent()}>
        <slot name="header" />
      </div>
    </div>
  {/if}
  <div
    class={brandedPanelTvSlots.content()}
    data-testid="branded-panel-content"
  >
    <slot />

    {#if showPoweredByDealmaker}
      <div
        class={brandedPanelTvSlots.poweredBy()}
        data-testid="powered-by-dealmaker"
      >
        {#if backgroundLightness > 50}
          <DMPoweredLogoDark />
        {:else}
          <DMPoweredLogoLight />
        {/if}
      </div>
    {/if}
  </div>
</div>
