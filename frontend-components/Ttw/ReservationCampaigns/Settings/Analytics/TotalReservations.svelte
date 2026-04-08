<script lang="ts">
  import {dollarFormatter} from 'Utility/formatters/currency';
  import ChartCard from 'Components/Ttw/ReservationCampaigns/Settings/Analytics/ChartCard.svelte';
  import {analytics} from 'Store/ttw/campaignStore';
  import {categories, series} from 'Utility/commons/charts/linearCharts';
  import {AnalyticsChartTypes} from 'Utility/ttw/campaignUtility';

  const yLabels = {
    formatter: dollarFormatter,
  };
</script>

<ChartCard
  type={AnalyticsChartTypes.LINEAR}
  name="total-reservations"
  title="Reservations & Incomplete"
  data={{
    series: series($analytics.reservationsAndIncomplete),
    categories: categories($analytics.reservationsAndIncomplete),
  }}
  {yLabels}
/>
