<script lang="ts">
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import {emailEventTooltips} from 'Utility/emailActivities/emailActivities';

  export let statId: string = '';
  export let mainText: string;
  export let mainCount: string;
  export let subCount: string = null;
  export let notOverview: boolean = false;
  export let includeTooltips: boolean = false;
</script>

<div class="grow">
  {#if includeTooltips}
    <Tooltip
      id="tooltip-{mainText}"
      tooltipText={emailEventTooltips[statId]}
      position="top"
    >
      <span class="main-text text-xs font-medium">{mainText}</span>
    </Tooltip>
  {:else}
    <span class="main-text text-xs font-medium">{mainText}</span>
  {/if}
  <div
    class={notOverview
      ? 'main-count text-m font-normal'
      : 'main-count text-lg font-medium'}
  >
    {mainCount}
    {#if subCount !== null}
      <span class="sub-count font-semibold text-xs">({subCount})</span>
    {/if}
  </div>
</div>

<style lang="scss">
  .main-text {
    color: #2e9990;
  }

  .main-count {
    color: #344054;
  }

  .sub-count {
    color: #98a2b3;
  }
</style>
