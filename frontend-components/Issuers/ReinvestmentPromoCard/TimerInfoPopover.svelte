<script lang="ts">
  import {LinearChart} from 'Catalyst/components/LinearChart';
  import Popover from 'Catalyst/components/Popover/Popover.svelte';
  import type {MonthlyTrendPoint} from 'Types/dynamicBlocks';

  export let triggerId: string;
  export let monthlyTrendCurve: MonthlyTrendPoint[];

  function formatMonthLabel(monthStr: string): string {
    const [year, month] = monthStr.split('-').map(Number);
    const date = new Date(year, month - 1, 1);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
    }).format(date);
  }

  $: chartData = {
    series: [
      {
        name: 'Re-investment potential',
        data: monthlyTrendCurve.map(p => p.amount),
        color: '#29A197',
      },
    ],
    categories: monthlyTrendCurve.map(p => formatMonthLabel(p.month)),
  };

  const yLabels = {
    formatter: (value: string | number) => {
      const num = typeof value === 'string' ? parseFloat(value) : value;
      if (num >= 1000000) return '$1M';
      if (num >= 1000) return `$${Math.round(num / 1000)}k`;
      return `$${num}`;
    },
    padding: 8,
    style: {fontSize: '8px'},
  };

  const chartOptionsOverrides = {
    chart: {
      height: '132px',
      selection: {enabled: false},
      zoom: {enabled: false},
      animations: {enabled: false},
      align: 'left',
    },
    legend: {show: false},
    tooltip: {enabled: false},
    states: {
      hover: {filter: {type: 'none'}},
      active: {filter: {type: 'none'}},
    },
    grid: {
      padding: {left: 0, right: 0},
    },
    xaxis: {
      labels: {style: {fontSize: '8px'}},
    },
    yaxis: {
      tickAmount: 5,
      labels: yLabels,
    },
  };
</script>

<Popover
  trigger="hover"
  triggeredBy="#{triggerId}"
  placement="top"
  header="Re-Investment Potential Over Time"
  on:show
>
  <div
    class="flex flex-col gap-[var(--spacing-2)] px-[var(--spacing-6)] pt-[var(--spacing-2)] pb-[var(--spacing-4)]"
  >
    <p
      class="[font:var(--font-size-text-xs)] text-[--palettes-neutral-500] leading-5"
    >
      Predicted re-investment if 150-day raise starts in each month
    </p>
    <div class="h-[132px] min-w-0">
      <LinearChart
        name="reinvestment-potential"
        data={chartData}
        {yLabels}
        {chartOptionsOverrides}
      />
    </div>
    <p
      class="[font:var(--font-size-text-xs)] font-[number:var(--font-weight-semibold)] text-[--palettes-neutral-500] leading-5"
    >
      This chart shows how predicted reinvestment potential decreases as you
      wait longer to start your raise. Acting within the optimal window
      maximizes your capital raising potential.
    </p>
  </div>
</Popover>
