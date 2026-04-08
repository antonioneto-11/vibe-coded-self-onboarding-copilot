import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {default as LinearChart} from './LinearChart.svelte';
import type {ApexOptions} from 'apexcharts/types';

export const styleOptions: ApexOptions = {
  chart: {
    height: '325px',
    type: 'line',
    toolbar: {
      show: false,
    },
  },
  tooltip: {
    enabled: true,
    x: {
      show: false,
    },
  },
  stroke: {
    width: 4,
    curve: 'smooth',
  },
  grid: {
    show: true,
    strokeDashArray: 4,
    padding: {
      left: 16,
      right: 2,
      top: -26,
    },
  },
  legend: {
    show: true,
    horizontalAlign: 'left',
  },
  series: [],
  xaxis: {
    categories: [],
    labels: {
      show: true,
    },
    axisBorder: {
      show: false,
    },
    axisTicks: {
      show: false,
    },
  },
};

export const linearChartTvProps = tv({
  slots: {},
  variants: {},
  defaultVariants: {},
});

export type LinearChartTVProps = VariantProps<typeof linearChartTvProps>;

export type LinearChartOwnProps = Partial<{
  chartOptionsOverrides: Partial<ApexOptions>;
}>;

export type LinearChartProps = LinearChartTVProps & LinearChartOwnProps & Class;

export {LinearChart};
