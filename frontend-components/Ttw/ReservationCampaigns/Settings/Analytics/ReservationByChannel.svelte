<script lang="ts">
  import ChartCard from 'Components/Ttw/ReservationCampaigns/Settings/Analytics/ChartCard.svelte';
  import {AnalyticsChartTypes, buildLegends} from 'Utility/ttw/campaignUtility';
  import {analytics} from 'Store/ttw/campaignStore';
  import {pieDataColors} from 'Catalyst/components/BarChart/PieChart';
  import type {AnalyticsData} from 'Types/Ttw/TtwTypes';
  import type {ApexNonAxisChartSeries} from 'apexcharts/types';
  import {dollarsToString} from 'Utility/formatters/currency';

  const labels: string[] = Object.keys($analytics?.reservationByChannel);
  const series: ApexNonAxisChartSeries = Object.values(
    $analytics?.reservationByChannel
  );
  const legends = buildLegends(labels, series, pieDataColors);

  const formatter = (value: string): string => {
    const amount = parseFloat(value);
    const amountInDollar = dollarsToString(amount, {removeZeroCents: true});
    return `$${amountInDollar}`;
  };

  const data: AnalyticsData = {
    series,
    labels,
    legends,
    colors: pieDataColors,
    showDefaultLegend: false,
  };
</script>

<ChartCard
  type={AnalyticsChartTypes.PIE}
  title="Reservation by Channel"
  name="reservation-by-channel"
  {data}
  {formatter}
/>
