<script lang="ts">
  import {createEventDispatcher, getContext} from 'svelte';
  import type {LayerCake} from 'layercake';
  import {hBarChartJs} from 'Catalyst/components/BarChart/Horizontal/horizontalBarChart';
  import {dataColorSet} from 'Utility/incomingPaymentsColorSet';

  export let formatValue: Function = d => d;

  const {data, width, x, y, xDomain} = getContext('LayerCake') as LayerCake;

  const barPercentage = d => ($x(d) / $xDomain[1]) * 100;

  $: barWidth =
    $width -
    hBarChartJs.listItem.barValue.width -
    hBarChartJs.listItem.contentWrapper.itemSpacing * 2 -
    hBarChartJs.listItem.label.width -
    hBarChartJs.listItem.base.paddingHPx;
  const dispatch = createEventDispatcher();

  const forwardMouseEnter = d => {
    return e => {
      if (e.layerX !== 0 && e.layerY !== 0 && d.description) {
        dispatch('mouseenter', {e, props: d});
      }
    };
  };
</script>

<div
  style="
    --horizontal-bar-slots-bar-container-hover:{hBarChartJs.bar.container.hover
    .bgColor};
    --h-bar-list-item-variants-hover-base-color:{hBarChartJs.listItem.variants
    .hover.base.color};
    width:{$width}px;
  "
>
  {#each $data as d, i}
    {@const tick = $y(d)}

    <div
      class="bar-list-item"
      style="
        border-radius: {hBarChartJs.listItem.base.borderRadius};
        padding: {hBarChartJs.listItem.base.padding};
      "
      data-testid="bar-list-item-{d.label}"
      on:mouseenter={forwardMouseEnter(d)}
      on:mouseleave
      role="group"
    >
      <div
        class="content-wrapper"
        style="gap: {hBarChartJs.listItem.contentWrapper.itemSpacing}px;"
      >
        <span
          class="text"
          style="
            color: {hBarChartJs.listItem.label.color};
            font: {hBarChartJs.listItem.label.typography};
            font-weight: {hBarChartJs.listItem.label.fontWeight};
            width: {hBarChartJs.listItem.label.width}px;
          ">{tick}</span
        >
        <div
          class="svg-bar-container"
          data-testid="svg-bar-container-{d.label}"
          style="height: {hBarChartJs.bar.height}; width: {barWidth}px;"
        >
          {#key $width}
            <svg class="full-size">
              <rect
                class="group-rect-shadow full-size"
                x="0"
                fill={hBarChartJs.bar.container.default.bgColor}
                ry="0.5rem"
              />
              <mask
                id="mask-h-bar-{i}"
                style="mask-type:alpha"
                maskUnits="userSpaceOnUse"
              >
                <rect class="full-size" x="0" ry="0.5rem" />
              </mask>
              <g mask="url(#mask-h-bar-{i})">
                <rect
                  fill={dataColorSet[dataColorSet.length - ($data.length - i)]}
                  x="0"
                  height="100%"
                  width="{barPercentage(d)}%"
                  ry="0.5rem"
                />
              </g>
            </svg>
          {/key}
        </div>
        <span
          class="text"
          style="
            color: {hBarChartJs.listItem.label.color};
            font: {hBarChartJs.listItem.barValue.typography};
            font-weight: {hBarChartJs.listItem.barValue.fontWeight};
            width: {hBarChartJs.listItem.barValue.width}px;
          ">{formatValue($x(d))}</span
        >
      </div>
    </div>
  {/each}
</div>

<style lang="scss">
  .group-rect-shadow:hover {
    fill: var(--horizontal-bar-slots-bar-container-hover);
  }

  .bar-list-item {
    display: flex;
    flex-direction: row;
    min-height: 2.5rem;

    &:hover {
      background-color: var(--h-bar-list-item-variants-hover-base-color);
    }
  }

  .svg-bar-container {
    display: flex;
  }

  .content-wrapper {
    display: flex;
    flex-direction: row;
    align-items: center;
  }

  .text {
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
  }

  .full-size {
    width: 100%;
    height: 100%;
  }

  .invisible {
    opacity: 0;
  }
</style>
