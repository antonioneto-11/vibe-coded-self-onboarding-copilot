<script lang="ts">
  import {getContext} from 'svelte';
  import type {LayerCake} from 'layercake';
  import {vBarChartJs} from 'Catalyst/components/BarChart/Vertical/verticalBarChart';

  export let tickMarks: boolean = false;
  export let gridlines: boolean = false;
  export let tickMarkLength: number = 6;
  export let baseline: boolean = false;
  export let snapLabels: boolean = false;
  export let ticks: unknown = undefined;
  export let tickGutter: number = 0;

  const {width, height, xScale, yRange} = getContext('LayerCake') as LayerCake;

  $: tickLen = tickMarks === true ? (tickMarkLength ?? 6) : $width / 16;

  $: isBandwidth = typeof $xScale.bandwidth === 'function';

  $: tickVals = Array.isArray(ticks)
    ? ticks
    : isBandwidth
      ? $xScale.domain()
      : typeof ticks === 'function'
        ? ticks($xScale.ticks())
        : $xScale.ticks(ticks);

  $: halfBand = isBandwidth ? $xScale.bandwidth() / 2 : 0;
</script>

<g class="axis x-axis" class:snapLabels>
  {#each tickVals as tick, i (tick)}
    {#if baseline === true}
      <line
        class="baseline"
        y1={$height}
        y2={$height}
        x1="0"
        x2={$width}
        stroke={vBarChartJs.axis.lines.color}
      />
    {/if}

    <g
      class="tick tick-{i}"
      transform="translate({$xScale(tick)},{Math.max(...$yRange)})"
    >
      {#if gridlines === true}
        <line
          stroke={vBarChartJs.axis.lines.color}
          class="gridline"
          x1={halfBand}
          x2={halfBand}
          y1={-$height}
          y2="0"
        />
      {/if}
      {#if tickMarks === true}
        <line
          stroke={vBarChartJs.axis.lines.color}
          class="tick-mark"
          x1={halfBand}
          x2={halfBand}
          y1={tickGutter}
          y2={tickGutter + tickLen}
        />
      {/if}
    </g>
  {/each}
</g>

<style lang="scss">
  .tick {
    font-size: 0.75rem;
  }

  line,
  .tick line {
    stroke-dasharray: 2;
  }

  .tick .tick-mark,
  .baseline {
    stroke-dasharray: 0;
  }
</style>
