<script lang="ts">
  import {LayerCake, Svg, Html} from 'layercake';
  import {scaleBand} from 'd3-scale';
  import {vBarChartJs} from 'Catalyst/components/BarChart/Vertical/verticalBarChart';
  import type {ChartData} from 'Store/deals/progress/progressStore';
  import Column from 'Catalyst/components/BarChart/Vertical/Components/Column.svelte';
  import AxisX from 'Catalyst/components/BarChart/Vertical/Components/AxisX.svelte';
  import AxisY from 'Catalyst/components/BarChart/Vertical/Components/AxisY.svelte';
  import Popover from 'Catalyst/components/BarChart/Common/Popover.svelte';
  import {usePopover} from 'Utility/deals/progress/popover';

  export let data: Array<ChartData> = [];
  export let leftLabel: boolean = true;
  export let topValue: number = data.reduce((acc, d) => acc + d[yKey], 0);
  export let bottomLabel: string = 'x Axis';
  export let fill: string = undefined;
  export let format: Function = (v: number): string | number => v;
  export let hasTooltip: boolean = false;

  const xKey: string = 'label';
  const yKey: string = 'value';
  const lineColor: string = vBarChartJs.axis.lines.color;
  const labelColor: string = vBarChartJs.axis.labels.color;
  const labelFontWeight: string = vBarChartJs.axis.labels.fontWeight;
  const labelTypography: string = vBarChartJs.axis.labels.typography;

  const popover = usePopover();
</script>

<div class="chart-container">
  <LayerCake
    padding={{top: 0, right: 0, bottom: 20, left: 20}}
    x={xKey}
    y={yKey}
    xScale={scaleBand().paddingInner(0.02).round(true)}
    xDomain={data.map(d => d[xKey])}
    yDomain={topValue > 0 ? [0, topValue] : [0]}
    {data}
  >
    <Svg>
      <AxisX />
      <AxisY {format} {leftLabel} tickMarks={true} />
      <Column
        {fill}
        showLabels={true}
        {xKey}
        on:mouseenter={popover.handleMouseEnter}
        on:mouseleave={popover.handleMouseLeave}
      />
    </Svg>
    <Html pointerEvents={false}>
      {#if $popover && hasTooltip}
        <Popover
          event={$popover}
          {format}
          on:mouseenter={popover.clearPopoverTimeout}
          on:mouseleave={popover.handleMouseLeave}
        />
      {/if}
    </Html>
  </LayerCake>
  <div class="bottom-label">
    <div
      class="left-square"
      style="border-left: 1px solid {lineColor}; border-bottom: 1px solid {lineColor}"
    />
    <div
      class="label"
      style="font: {labelTypography}; font-weight: {labelFontWeight}; color: {labelColor};"
    >
      {bottomLabel}
    </div>
    <div
      class="right-square"
      style="border-right: 1px solid {lineColor}; border-bottom: 1px solid {lineColor}"
    />
  </div>
</div>

<style lang="scss">
  .bottom-label {
    display: flex;
    justify-content: center;
    align-items: center;
    text-align: center;
    font-style: normal;
    line-height: 1rem;
    margin-top: -0.5rem;

    & .label {
      min-width: max-content;
      margin-top: 0.75rem;
    }
    & .left-square {
      width: 100%;
      height: 1rem;
      margin-right: 0.5rem;
      margin-left: 2.75rem;
    }

    & .right-square {
      width: 100%;
      height: 1rem;
      margin-left: 0.5rem;
      margin-right: 1rem;
    }
  }
  .chart-container {
    width: 100%;
    height: 100%;
    margin: 0 auto;

    & :global(.layercake-layout-html) {
      inset: 0 !important;
    }
  }
</style>
