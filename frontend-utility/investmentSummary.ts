import type {CompanyValuation, UserInvestment} from 'Store/engageStore';
import type {ApexOptions} from 'apexcharts/types';
import {formatValuationDate} from './valuations';

export interface ChartDataPoint {
  title: string;
  date: string;
  amount: number;
  pricePerShare?: number;
}

export interface ChartData {
  titles: string[];
  timestamps: number[];
  amounts: number[];
  dataPoints: ChartDataPoint[];
}

export const formatCurrency = (
  amount: number,
  symbol = '$',
  maxFractionDigits = 2
): string => {
  return `${symbol}${new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: maxFractionDigits,
  }).format(amount)}`;
};

const formatYAxisLabel = (value: number, symbol: string): string => {
  if (value >= 1000000) {
    return `${symbol}${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `${symbol}${(value / 1000).toFixed(1)}K`;
  }
  return `${symbol}${value}`;
};

export const getSortedValuations = (
  valuations: CompanyValuation[]
): CompanyValuation[] => {
  return [...valuations].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
};

export const getCurrentValuation = (valuations: CompanyValuation[]): number => {
  if (valuations.length === 0) return 0;
  const sorted = getSortedValuations(valuations);
  return sorted[sorted.length - 1].amount;
};

export const formatFullDate = formatValuationDate;

export const buildChartData = (
  valuations: CompanyValuation[],
  investments: UserInvestment[] = []
): ChartData => {
  if (valuations.length === 0) {
    return {titles: [], timestamps: [], amounts: [], dataPoints: []};
  }

  const sorted = getSortedValuations(valuations);
  const firstValuation = sorted[0];
  const lastValuation = sorted[sorted.length - 1];

  const titles: string[] = [];
  const timestamps: number[] = [];
  const amounts: number[] = [];
  const dataPoints: ChartDataPoint[] = [];

  const startDate = new Date(firstValuation.date);
  startDate.setMonth(startDate.getMonth() - 3);
  titles.push('');
  amounts.push(firstValuation.amount);
  timestamps.push(startDate.getTime());
  dataPoints.push({title: '', date: '', amount: firstValuation.amount});

  sorted.forEach(val => {
    titles.push(val.title || '');
    amounts.push(val.amount);
    timestamps.push(new Date(val.date).getTime());
    dataPoints.push({
      title: val.title || '',
      date: val.date,
      amount: val.amount,
      pricePerShare: val.price_per_share,
    });
  });

  const lastValDate = new Date(lastValuation.date);
  const lastInvestmentDate =
    investments.length > 0
      ? new Date(
          Math.max(...investments.map(inv => new Date(inv.date).getTime()))
        )
      : null;

  const endDate = new Date(
    lastInvestmentDate && lastInvestmentDate > lastValDate
      ? lastInvestmentDate
      : lastValDate
  );
  endDate.setMonth(endDate.getMonth() + 3);

  titles.push('');
  amounts.push(lastValuation.amount);
  timestamps.push(endDate.getTime());
  dataPoints.push({title: '', date: '', amount: lastValuation.amount});

  return {titles, timestamps, amounts, dataPoints};
};

const VALUATION_LINE_COLOR = '#29A197';
const INVESTMENT_MARKER_COLOR = '#6366f1';
const INVESTMENT_LABEL_TEXT = 'You Invested Here';
const CHART_HEIGHT = 320;
const Y_AXIS_PADDING_MULTIPLIER = 1.2;
const GRID_COLOR = '#E5E7EB';

export const buildInvestmentAnnotations = (
  investments: UserInvestment[] = []
) => {
  if (!investments.length) return [];

  return investments.map(investment => ({
    x: new Date(investment.date).getTime(),
    strokeDashArray: 6,
    borderColor: INVESTMENT_MARKER_COLOR,
    borderWidth: 2,
    opacity: 1,
    label: {
      borderColor: INVESTMENT_MARKER_COLOR,
      style: {
        color: '#fff',
        background: INVESTMENT_MARKER_COLOR,
        fontSize: '11px',
        fontWeight: 600,
        padding: {left: 8, right: 8, top: 4, bottom: 4},
      },
      text: INVESTMENT_LABEL_TEXT,
      orientation: 'horizontal' as const,
      position: 'top' as const,
      offsetY: -5,
    },
  }));
};

export const escapeHtml = (str: string): string => {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
};

const buildCustomTooltip = (chartData: ChartData, currencySymbol: string) => {
  return ({
    dataPointIndex,
  }: {
    series: number[][];
    seriesIndex: number;
    dataPointIndex: number;
    w: unknown;
  }) => {
    const point = chartData.dataPoints[dataPointIndex];
    if (!point || !point.title) return '';

    const valuationColor = VALUATION_LINE_COLOR;
    const priceColor = INVESTMENT_MARKER_COLOR;

    const safeTitle = escapeHtml(point.title);
    const safeValuation = escapeHtml(
      formatCurrency(point.amount, currencySymbol)
    );

    let html =
      '<div class="apexcharts-tooltip-custom" style="padding: 10px 14px; font-size: 13px; line-height: 1.6;">';
    html += `<div style="font-weight: 700; font-size: 14px; margin-bottom: 4px;">${safeTitle}</div>`;
    html += '<div style="display: flex; align-items: center; gap: 6px;">';
    html += `<span style="width: 8px; height: 8px; border-radius: 50%; background: ${valuationColor}; display: inline-block;"></span>`;
    html += `<span>Valuation ${safeValuation}</span>`;
    html += '</div>';

    if (point.pricePerShare) {
      const safePricePerShare = escapeHtml(
        formatCurrency(point.pricePerShare, currencySymbol, 4)
      );
      html += '<div style="display: flex; align-items: center; gap: 6px;">';
      html += `<span style="width: 8px; height: 8px; border-radius: 50%; background: ${priceColor}; display: inline-block;"></span>`;
      html += `<span>Price per share ${safePricePerShare}</span>`;
      html += '</div>';
    }

    if (point.date) {
      const safeDate = escapeHtml(formatFullDate(point.date));
      html += `<div style="color: #6B7280; margin-top: 4px; font-size: 12px;">${safeDate}</div>`;
    }

    html += '</div>';
    return html;
  };
};

export const buildChartOptions = (
  chartData: ChartData,
  investments: UserInvestment[],
  currencySymbol: string
): ApexOptions => {
  const maxValue =
    Math.max(...chartData.amounts, 0) * Y_AXIS_PADDING_MULTIPLIER;
  const investmentAnnotations = buildInvestmentAnnotations(investments);

  const seriesData = chartData.timestamps.map((timestamp, idx) => ({
    x: timestamp,
    y: chartData.amounts[idx],
  }));

  return {
    chart: {
      height: CHART_HEIGHT,
      type: 'area',
      toolbar: {show: false},
      zoom: {enabled: false},
    },
    series: [{name: 'Company Valuation', data: seriesData}],
    xaxis: {
      type: 'datetime',
      labels: {
        rotate: -45,
        rotateAlways: false,
        style: {fontSize: '11px'},
        formatter: () => '',
      },
      axisBorder: {show: false},
      axisTicks: {show: false},
      tooltip: {
        enabled: true,
        formatter: (_value: string, opts?: {dataPointIndex: number}) => {
          if (!opts || opts.dataPointIndex < 0) return '';
          const point = chartData.dataPoints[opts.dataPointIndex];
          if (!point || !point.date) return '';
          return formatFullDate(point.date);
        },
      },
    },
    yaxis: {
      min: 0,
      max: maxValue,
      labels: {
        formatter: (value: number) => formatYAxisLabel(value, currencySymbol),
      },
    },
    colors: [VALUATION_LINE_COLOR],
    stroke: {curve: 'straight', width: 3},
    markers: {
      size: 5,
      colors: [VALUATION_LINE_COLOR],
      strokeColors: '#fff',
      strokeWidth: 2,
      hover: {size: 7, sizeOffset: 3},
    },
    grid: {
      show: true,
      borderColor: GRID_COLOR,
      strokeDashArray: 4,
      position: 'back',
      xaxis: {lines: {show: false}},
      yaxis: {lines: {show: true}},
    },
    tooltip: {
      enabled: true,
      custom: buildCustomTooltip(chartData, currencySymbol),
    },
    annotations: {
      xaxis: [
        ...investmentAnnotations,
        {
          x: chartData.timestamps[chartData.timestamps.length - 1],
          strokeDashArray: 0,
          borderColor: 'transparent',
          label: {
            borderColor: 'transparent',
            style: {
              color: '#6B7280',
              background: 'transparent',
              fontSize: '11px',
              fontWeight: 400,
              padding: {left: 0, right: 0, top: 0, bottom: 0},
            },
            text: new Date().getFullYear().toString(),
            orientation: 'horizontal',
            position: 'bottom',
            offsetY: 20,
            offsetX: -20,
          },
        },
      ],
    },
    fill: {
      type: 'gradient',
      gradient: {
        shadeIntensity: 0.25,
        inverseColors: false,
        opacityFrom: 0.5,
        opacityTo: 0,
        stops: [0, 100],
      },
    },
    legend: {show: false},
    dataLabels: {enabled: false},
  };
};
