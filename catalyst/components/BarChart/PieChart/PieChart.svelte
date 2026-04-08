<script lang="ts">
  import {Chart} from 'flowbite-svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {styleOptions} from '.';
  import type {ApexOptions} from 'apexcharts/types';
  import type {AnalyticsData} from 'Types/Ttw/TtwTypes';

  export let name: string = 'pie-chart';
  export let data: AnalyticsData = {};

  export let formatter: (val: string) => string = (val: string) => val;

  let options: ApexOptions = {...styleOptions};

  options = {
    ...options,
    series: data.series,
    labels: data.labels,
    colors: data.colors,
    legend: {
      ...options.legend,
      show: data.showDefaultLegend,
    },
    plotOptions: {
      ...options.plotOptions,
      pie: {
        ...options.plotOptions.pie,
        donut: {
          ...options.plotOptions.pie.donut,
          labels: {
            ...options.plotOptions.pie.donut.labels,
            value: {
              ...options.plotOptions.pie.donut.labels.value,
              formatter,
            },
          },
        },
      },
    },
  };
</script>

<div data-testid={`pie-chart-${name}`}>
  <Chart {...$$restProps} {options} />

  {#if !data.showDefaultLegend && data.legends}
    {#each data.legends as legend}
      <div class="flex justify-between" data-testid="custom-legend">
        <div class="legend">
          <div class="icon" style={`color: ${legend.color}`}>
            <Icon density="compact" name="dot" size="20dp" />
          </div>
          <span class="text-sm text-gray-500 dark:text-gray-400">
            {legend.name}
          </span>
        </div>
        <div class="inline-flex">
          <span class="text-sm text-gray-500 dark:text-gray-400">
            {legend.amount}
          </span>
        </div>
      </div>
    {/each}
  {/if}
</div>

<style lang="scss">
  .legend {
    display: flex;
    justify-content: space-between;
    padding-bottom: 0.5rem;

    .icon {
      display: inline-flex;
      align-items: center;
      padding-right: 0.1rem;
    }
  }
</style>
