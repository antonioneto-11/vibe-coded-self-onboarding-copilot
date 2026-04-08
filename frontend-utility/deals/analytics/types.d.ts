export type PerformanceDataFilters = {
  dealId: string;
  aggregation: 'last_7_days' | 'daily' | 'weekly' | 'monthly';
};

export type PerformanceDataApiParams = PerformanceDataFilters & {};

export type PerformanceData = {
  period: string;
  period_end: string | null;

  // Spend
  actual_spend: number;
  forecast_spend: number;
  delta_spend: number;

  // Traffic
  actual_traffic: number;
  forecast_traffic: number;
  delta_traffic: number;

  // Starts
  actual_starts: number;
  forecast_starts: number;
  delta_starts: number;

  // TOFU
  actual_tofu: number;
  forecast_tofu: number;
  delta_tofu: number;

  // TOFU $
  actual_tofu_amount: number;
  forecast_tofu_amount: number;
  delta_tofu_amount: number;

  // Funded
  actual_funded: number;
  forecast_funded: number;
  delta_funded: number;

  // Funded $
  actual_funded_amount: number;
  forecast_funded_amount: number;
  delta_funded_amount: number;
};

export type PerformanceDataApiResponse = PerformanceData[];

// Column definition types for performance data table
export type MetricType = 'currency' | 'numeric';

export interface MetricColumnGroupConfig {
  headerName: string;
  metricKey: string;
  type: MetricType;
}
