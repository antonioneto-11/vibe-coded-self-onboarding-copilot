import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {default as PieChart} from './PieChart.svelte';
import type {ApexOptions} from 'apexcharts/types';
import {
  dataColorSetsDefaultDefaultDefault,
  dataColorSetsColorSet2DataPoint6Default,
  dataColorSetsColorSet1DataPoint3Default,
  dataColorSetsColorSet1DataPoint1Default,
  dataColorSetsColorSet1DataPoint2Default,
  dataColorSetsColorSet1DataPoint4Default,
} from 'Catalyst/tokens/output/bar-chart/data-color-sets.js';

export const pieDataColors = [
  dataColorSetsDefaultDefaultDefault,
  dataColorSetsColorSet1DataPoint3Default,
  dataColorSetsColorSet2DataPoint6Default,
  dataColorSetsColorSet1DataPoint1Default,
  dataColorSetsColorSet1DataPoint4Default,
  dataColorSetsColorSet1DataPoint2Default,
];

export const styleOptions: ApexOptions = {
  chart: {
    height: 300,
    width: '100%',
    type: 'donut',
  },
  tooltip: {
    enabled: false,
  },
  stroke: {
    colors: ['transparent'],
  },
  plotOptions: {
    pie: {
      expandOnClick: false,
      donut: {
        labels: {
          show: true,
          name: {
            show: true,
            fontFamily: 'Inter, sans-serif',
            offsetY: 20,
          },
          value: {
            show: true,
            fontFamily: 'Inter, sans-serif',
            offsetY: -20,
          },
        },
        size: '80%',
      },
      dataLabels: {
        offset: -25,
      },
    },
  },
  grid: {
    padding: {
      top: -2,
    },
  },
  dataLabels: {
    enabled: true,
    textAnchor: 'end',
    enabledOnSeries: [],
    distributed: false,
    offsetY: 120,
    offsetX: 120,
    style: {
      fontSize: '0.5rem',
      fontFamily: 'Inter, sans-serif',
      fontWeight: 600,
      colors: ['#000'],
    },
    dropShadow: {
      enabled: false,
    },
  },
  legend: {
    position: 'bottom',
    horizontalAlign: 'center',
    showForSingleSeries: true,
    fontFamily: 'Inter, sans-serif',
    itemMargin: {
      horizontal: 10,
      vertical: 5,
    },
  },
};

export const pieChartTvProps = tv({
  slots: {},
  variants: {},
  defaultVariants: {},
});

export type PieChartTVProps = VariantProps<typeof pieChartTvProps>;

export type PieChartOwnProps = Partial<{}>;

export type PieChartProps = PieChartTVProps & PieChartOwnProps & Class;

export {PieChart};
