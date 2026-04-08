<script lang="ts">
  import {getContext} from 'svelte';
  import type {LayerCake} from 'layercake';
  import {
    vBarChartJs,
    dataColorSets,
  } from 'Catalyst/components/BarChart/Vertical/verticalBarChart';
  import {createEventDispatcher} from 'svelte';

  export let fill: string = undefined;
  export let stroke: string = '#000';
  export let strokeWidth: number = 0;
  export let showLabels: boolean = false;
  export let xKey: string = 'label';

  const {data, xGet, yGet, x, yRange, xScale, y, height} = getContext(
    'LayerCake'
  ) as LayerCake;

  $: columnWidth = d => {
    const vals = $xGet(d);
    return Math.abs(vals[1] - vals[0]);
  };

  $: columnHeight = d => {
    return $yRange[0] - $yGet(d);
  };

  const dispatch = createEventDispatcher();

  const getHandleMousemoveFunction = d => {
    const handleMousemoveFunction = e => {
      if (e.layerX !== 0 && e.layerY !== 0 && d.description) {
        dispatch('mouseenter', {e, props: d});
      }
    };

    return handleMousemoveFunction;
  };

  const rotateLabel = vBarChartJs.label.container.rotate ? 'rotate(-90)' : '';
</script>

<g class="column-group">
  {#each $data as d, i}
    {@const colHeight = columnHeight(d)}
    {@const xGot = $xGet(d)}
    {@const xPos = Array.isArray(xGot) ? xGot[0] : xGot}
    {@const colWidth = $xScale.bandwidth ? $xScale.bandwidth() : columnWidth(d)}
    {@const yValue = $y(d)}
    <g
      on:mouseenter={getHandleMousemoveFunction(d)}
      on:mouseleave
      role="progressbar"
    >
      <rect
        class="group-rect-shadow"
        data-id="shadow-{i}"
        data-testid="column-shadow-{i}"
        data-range={$x(d)}
        data-count={yValue}
        x={colWidth / 2 + xPos}
        y="0"
        width={vBarChartJs.bar.width}
        height={$height}
        fill={vBarChartJs.barContainer.default.bgColor}
        {stroke}
        stroke-width={strokeWidth}
        rx={vBarChartJs.label.container.px}
      />
      <mask id="mask0-{i}" style="mask-type:alpha" maskUnits="userSpaceOnUse">
        <rect
          class="group-rect"
          data-id="shadow-{i}"
          data-range={$x(d)}
          x={colWidth / 2 + xPos}
          y="0"
          width={vBarChartJs.bar.width}
          height={$height}
          rx={vBarChartJs.label.container.px}
        />
      </mask>
      <g mask="url(#mask0-{i})">
        <rect
          data-testid="column-data-{i}"
          class="group-rect"
          data-id={i}
          data-range={$x(d)}
          data-count={yValue}
          x={colWidth / 2 + xPos}
          y={$yGet(d)}
          width={vBarChartJs.bar.width}
          height={colHeight}
          fill={fill ? fill : dataColorSets[`point${i + 1}Default`]}
          {stroke}
          stroke-width={strokeWidth}
          rx={vBarChartJs.label.container.px}
        />
      </g>
    </g>
    {#if showLabels && d[xKey]}
      <text
        data-testid="column-label-{i}"
        fill={vBarChartJs.label.color}
        transform={rotateLabel}
        y={xPos + colWidth / 2 - 6}
        x={-$height}
        text-anchor="start">{d[xKey]}</text
      >
    {/if}
  {/each}
</g>

<style lang="scss">
  text {
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.25rem;
  }

  rect {
    border-radius: 1rem;
  }

  .column-group {
    & .group-rect-shadow:hover {
      fill: #e9e9e9;
    }
  }
</style>
