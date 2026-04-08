<script lang="ts">
  import {LayerCake, Html} from 'layercake';
  import {scaleBand} from 'd3-scale';
  import Rows from 'Catalyst/components/BarChart/Horizontal/Components/Rows.svelte';
  import type {HorizontalBarChartDataRow} from 'Catalyst/components/BarChart/Horizontal/horizontalBarChart';
  import Popover from 'Catalyst/components/BarChart/Common/Popover.svelte';
  import {usePopover} from 'Utility/deals/progress/popover';
  import {totalSum} from 'Utility/deals/progress/progressKinds';

  export let data: Array<HorizontalBarChartDataRow>;
  export let formatValue: Function = undefined;
  export let hasPopover: boolean = false;

  const xKey: string = 'value';
  const yKey: string = 'label';

  const popover = usePopover();
  $: topValue = totalSum(data);
</script>

<div class="chart-container" data-testid="horizontal-bar-chart">
  <LayerCake
    x={xKey}
    y={yKey}
    yScale={scaleBand().paddingInner(0.05)}
    xDomain={[0, topValue]}
    yDomainSort={false}
    {data}
  >
    <Html>
      <Rows
        {formatValue}
        on:mouseenter={popover.handleMouseEnter}
        on:mouseleave={popover.handleMouseLeave}
      />

      {#if $popover && hasPopover}
        <Popover
          event={$popover}
          format={formatValue}
          on:mouseenter={popover.clearPopoverTimeout}
          on:mouseleave={popover.handleMouseLeave}
          on:action
        />
      {/if}
    </Html>
  </LayerCake>
</div>

<style lang="scss">
  .chart-container {
    width: 100%;
    height: 100%;
    margin: 0 auto;

    & :global(.content-wrapper) {
      width: 100%;
    }
  }
</style>
