<script lang="ts">
  import {getContext} from 'svelte';
  import type {LayerCake} from 'layercake';
  import {vBarChartJs} from 'Catalyst/components/BarChart/Vertical/verticalBarChart';

  export let tickMarks: boolean = false;
  export let labelPosition = 'even';
  export let snapBaselineLabel: boolean = false;
  export let gridlines: boolean = false;
  export let tickMarkLength: number = undefined;
  export let format: Function = d => d;
  export let ticks: unknown = 4;
  export let tickGutter: number = 0;
  export let dx: number = 0;
  export let dy: number = 0;
  export let charPixelWidth: number = 7.25;
  export let leftLabel: boolean = true;

  const {xRange, yScale, width} = getContext('LayerCake') as LayerCake;

  $: isBandwidth = typeof $yScale.bandwidth === 'function';

  $: tickVals = Array.isArray(ticks)
    ? ticks
    : isBandwidth
      ? $yScale.domain()
      : typeof ticks === 'function'
        ? ticks($yScale.ticks())
        : $yScale.ticks(ticks);

  const calcStringLength = (sum, val) => {
    if (val === ',' || val === '.') return sum + charPixelWidth * 0.5;
    return sum + charPixelWidth;
  };

  $: tickLen =
    tickMarks === true
      ? labelPosition === 'above'
        ? (tickMarkLength ?? widestTickLen)
        : (tickMarkLength ?? 6)
      : 0;

  $: widestTickLen = Math.max(
    10,
    Math.max(
      ...tickVals.map(d =>
        format(d).toString().split('').reduce(calcStringLength, 0)
      )
    )
  );

  $: x1 = -tickGutter - (labelPosition === 'above' ? widestTickLen : tickLen);
  $: y = isBandwidth ? $yScale.bandwidth() / 2 : 0;

  $: maxTickValPx = Math.max(...tickVals.map($yScale));
</script>

<g class="axis y-axis">
  {#each tickVals as tick (tick)}
    {@const tickValPx = $yScale(tick)}
    <g
      class="tick tick-{tick}"
      transform="translate({$xRange[0]}, {tickValPx})"
    >
      {#if gridlines === true}
        <line class="gridline" {x1} x2={$width} y1={y} y2={y} />
      {/if}
      {#if tickMarks === true && leftLabel === true}
        <line
          class="tick-mark"
          x1={x1 + 6}
          x2={x1 + 14}
          y1={y}
          y2={y}
          stroke={vBarChartJs.axis.lines.color}
        />
      {/if}
      {#if leftLabel}
        <text
          data-testid="y-axis-label"
          fill={vBarChartJs.axis.labels.color}
          x={x1 - 10}
          {y}
          dx={dx + (labelPosition === 'even' ? 10 : 0)}
          text-anchor={labelPosition === 'above' ? 'start' : 'end'}
          dy={dy +
            (labelPosition === 'above' ||
            (snapBaselineLabel === true && tickValPx === maxTickValPx)
              ? -3
              : 4)}
          >{format(tick)}
        </text>
      {/if}
    </g>
  {/each}
</g>

<style lang="scss">
  .tick {
    font-size: 0.75rem;
  }

  .y-axis {
    margin-right: -2rem;
  }
  .tick .gridline {
    stroke-dasharray: 2;
  }

  .tick.tick-0 line {
    stroke-dasharray: 0;
  }
</style>
