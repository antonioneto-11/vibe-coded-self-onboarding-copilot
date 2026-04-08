export type MonthlyTrendPoint = {
  amount: number;
  month: string;
};

export type ReinvestmentBannerBlock = {
  id: number;
  frozen_predicted_amount: number | string;
  frozen_optimal_month: string;
  total_past_investors_count: number;
  high_propensity_count: number;
  accredited_count: number;
  whales_count: number;
  monthly_trend_curve: MonthlyTrendPoint[];
  activated_at: string;
  expires_at: string;
};

export type DynamicBlocksResponse = {
  reinvestment_banner?: ReinvestmentBannerBlock;
};
