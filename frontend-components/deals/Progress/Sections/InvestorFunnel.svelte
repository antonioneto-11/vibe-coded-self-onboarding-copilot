<script lang="ts">
  import VerticalBarChart from 'Catalyst/components/BarChart/Vertical/VerticalBarChart.svelte';
  import {dataColorSets} from 'Catalyst/components/BarChart/Vertical/verticalBarChart';
  import Spinner from 'Components/Common/Spinner.svelte';
  import type {ChartData} from 'Store/deals/progress/progressStore';
  import KindsDropdown from 'Components/deals/Progress/InvestorFunnel/KindsDropdown.svelte';
  import {
    totalSum,
    getFormatByKind,
  } from 'Utility/deals/progress/progressKinds';
  import {
    investorFunnelStore,
    isLoading,
    currentKind,
  } from 'Store/deals/progress/progressStore';

  let dataPrePay: Array<ChartData> = [];
  let dataPaid: Array<ChartData> = [];
  let topValue: number = 0;

  $: format = getFormatByKind($currentKind);
  $: dataPrePay = $investorFunnelStore[$currentKind].slice(0, 4);
  $: dataPaid = $investorFunnelStore[$currentKind].slice(4);
  $: topValue = totalSum($investorFunnelStore[$currentKind]);
</script>

<div class="investor-funnel-container">
  <div class="col-12 px-0 mb-4">
    <div class="d-flex justify-content-between investor-funnel-header">
      <span class="box-title" data-testid="investor-funnel-title"
        >Investor funnel</span
      >
      <div class="dropdown-container">
        <KindsDropdown />
      </div>
    </div>
  </div>
  <div class="col-12 pb-3 pr-0">
    <div
      class="chart-container d-flex justify-content-center"
      data-testid="investor-funnel"
    >
      {#if $isLoading}
        <Spinner size="sm" />
      {:else}
        <div class="left-chart">
          <VerticalBarChart
            data={dataPrePay}
            {topValue}
            bottomLabel="Pre-payment"
            fill={undefined}
            {format}
            hasTooltip
          />
        </div>
        <div class="right-chart">
          <VerticalBarChart
            data={dataPaid}
            leftLabel={false}
            {topValue}
            bottomLabel="Paid"
            fill={dataColorSets.default}
            hasTooltip
            {format}
          />
        </div>
      {/if}
    </div>
  </div>
</div>

<style lang="scss">
  .left-chart {
    max-width: 24rem;
    width: 100%;
  }

  .investor-funnel-container {
    width: 100%;
    container-type: inline-size;
    container-name: investor-funnel-container;
  }

  .investor-funnel-header {
    display: flex;
    width: 100%;

    @container investor-funnel-container (max-width: 340px) {
      flex-direction: column;

      .dropdown-container {
        margin-left: -1rem;
        margin-top: 0.5rem;
      }
    }
  }

  .right-chart {
    width: 100%;
    max-width: 7rem;
    margin-left: -2rem;
  }

  .chart-container {
    margin: 0 auto;
    max-width: 38rem;
    width: 100%;
    height: 100%;
    min-height: 10rem;
  }

  .box-title {
    color: #7d7d7d;
    font-size: 1.125rem;
    font-style: normal;
    font-weight: 400;
    line-height: 1.75rem;
    display: flex;
    align-items: center;
    white-space: nowrap;
  }
</style>
