<script lang="ts">
  import {Chart} from 'flowbite-svelte';
  import {merge} from 'lodash';
  import {styleOptions} from '.';
  import type {ApexOptions} from 'apexcharts/types';
  import type {AnalyticsData} from 'Types/Ttw/TtwTypes';

  export let name: string = 'linear';
  export let data: AnalyticsData = {};
  export let yLabels: object = {};
  export let chartOptionsOverrides: Partial<ApexOptions> = {};

  const options: ApexOptions = merge(
    {},
    styleOptions,
    {
      series: data.series,
      xaxis: {
        categories: data.categories,
      },
      yaxis: {
        labels: yLabels,
      },
    },
    chartOptionsOverrides
  );
</script>

<div data-testid={`linear-chart-${name}`}>
  <Chart {...$$restProps} {options} />
</div>
