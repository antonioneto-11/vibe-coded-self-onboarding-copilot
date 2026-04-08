<script lang="ts">
  import ChartCard from 'Components/Ttw/ReservationCampaigns/Settings/Analytics/ChartCard.svelte';
  import {analytics} from 'Store/ttw/campaignStore';
  import {categories, series} from 'Utility/commons/charts/linearCharts';
  import {AnalyticsChartTypes} from 'Utility/ttw/campaignUtility';
</script>

<ChartCard
  type={AnalyticsChartTypes.LINEAR}
  title="Reservation Funnel"
  name="reservation-funnel"
  data={{
    series: series($analytics.reservationsFunnel),
    categories: categories($analytics.reservationsFunnel),
  }}
/>
