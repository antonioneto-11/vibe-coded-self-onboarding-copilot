<script lang="ts">
  import Card from 'Catalyst/components/Card/Card.svelte';
  import {LinearChart} from 'Catalyst/components/LinearChart';
  import {PieChart} from 'Catalyst/components/BarChart/PieChart';
  import type {AnalyticsData} from 'Types/Ttw/TtwTypes';
  import {AnalyticsChartTypes} from 'Utility/ttw/campaignUtility';

  export let title: string = '';
  export let data: AnalyticsData = {};
  export let name: string = '';
  export let yLabels: object = {};
  export let type: string = '';

  export let formatter: (val: string) => string = (val: string) => val;

  const CHARTS = {
    [AnalyticsChartTypes.LINEAR]: LinearChart,
    [AnalyticsChartTypes.PIE]: PieChart,
  };
</script>

<div class="w-full" data-testId="chart-card-{name}">
  <Card class="h-full">
    <div>
      <div class="header">
        <h3 class="title">{title}</h3>
      </div>
      <div class="body">
        <svelte:component
          this={CHARTS[type]}
          {data}
          {name}
          {yLabels}
          {formatter}
        />
      </div>
    </div>
  </Card>
</div>

<style lang="scss">
  .header {
    padding-bottom: 0.813rem;
    border-bottom: 1px solid #ecf1fb;
    margin-bottom: 1.5rem;
  }

  .title {
    color: #354764;
    font-size: 1.125rem;
    line-height: 1.75rem;
    font-weight: 500;
  }
</style>
