declare module 'apexcharts/types' {
  export interface ApexOptions {
    annotations?: ApexAnnotations;
    chart?: ApexChart;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    colors?: any[];
    dataLabels?: ApexDataLabels;
    fill?: ApexFill;
    forecastDataPoints?: ApexForecastDataPoints;
    grid?: ApexGrid;
    labels?: string[];
    legend?: ApexLegend;
    markers?: ApexMarkers;
    noData?: ApexNoData;
    plotOptions?: ApexPlotOptions;
    responsive?: ApexResponsive[];
    series?: ApexAxisChartSeries | ApexNonAxisChartSeries;
    states?: ApexStates;
    stroke?: ApexStroke;
    subtitle?: ApexTitleSubtitle;
    theme?: ApexTheme;
    title?: ApexTitleSubtitle;
    tooltip?: ApexTooltip;
    xaxis?: ApexXAxis;
    yaxis?: ApexYAxis | ApexYAxis[];
  }

  export type ApexAxisChartSeries = {
    name?: string;
    type?: string;
    color?: string;
    group?: string;
    zIndex?: number;
    data:
      | (number | null)[]
      | {
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          x: any;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          y: any;
          fill?: ApexFill;
          fillColor?: string;
          strokeColor?: string;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          meta?: any;
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          goals?: any;
          barHeightOffset?: number;
          columnWidthOffset?: number;
        }[]
      | [number, number | null][]
      | [number, (number | null)[]][]
      | number[][];
  }[];

  export type ApexNonAxisChartSeries = number[];
}
