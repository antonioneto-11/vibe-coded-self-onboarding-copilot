<script lang="ts">
  import type {LayerCake} from 'layercake';
  import {getContext} from 'svelte';
  import {stackedBar} from '../';

  const {data, xGet, yGet, zGet, width} = getContext('LayerCake') as LayerCake;
  const lastItem = $data.length - 1;

  $: columnWidth = d => {
    const xVals = $xGet(d);
    return xVals[1] - xVals[0];
  };
</script>

<g class="bar-group">
  {#each $data as series}
    {#each series as d, i}
      <rect
        class="group-rect"
        data-id={i}
        data-testid="section-{series.index}"
        x={$xGet(d)[0]}
        y={$yGet(d)}
        height={stackedBar.barContainer.height}
        width={columnWidth(d) +
          (lastItem === series.index
            ? columnWidth(d) > 0
              ? stackedBar.barContainer.px
              : 0
            : columnWidth(d) + stackedBar.barContainer.itemSpacing > 0
              ? stackedBar.barContainer.itemSpacing
              : 0)}
        fill={$zGet(series)}
      />
    {/each}
  {/each}
  <rect
    class="background-rect"
    data-testid="background-rect"
    x={stackedBar.barContainer.itemSpacing}
    y={stackedBar.barContainer.itemSpacing}
    height={stackedBar.barContainer.borderHeight}
    width={$width + stackedBar.barContainer.height}
    stroke={stackedBar.barContainer.borderColor}
    stroke-width={stackedBar.barContainer.px}
    stroke-linecap="round"
    fill="transparent"
    rx={stackedBar.barContainer.height / 1.5}
  />
</g>

<style lang="scss">
  .background-rect:hover {
    stroke: #e9e9e9;
  }
</style>
