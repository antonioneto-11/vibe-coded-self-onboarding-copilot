export type ForecastingData = {
  input_id: string;
  user_id: string;
  user_name: string;
  portal_id: string;
  mode: string;
  submission_timestamp: string;
  form_data: ForecastingFormData;
};

export type ForecastingFormData = {
  campaign_duration: {start_date: string; end_date: string};
  cost_per_page_view_usd: number;
  start_percentage: number;
  tofu_percentage: number;
  funded_percentage: number;
  avg_tofu_amount_usd: number;
  avg_funded_amount_usd: number;
  total_budget_usd: number;
  partnership_budget_percentage: number;
  target_raise_usd: number;
  events: ForecastingEvent[];
  total_events_budget_percentage: number;
};

export type ForecastingEvent = {
  name: string;
  start_date: string;
  end_date: string;
  percentage_of_total_events_budget: number;
  amount_usd: number;
};

// API payload types (without backend-calculated fields)
export type ForecastingEventAPI = Omit<ForecastingEvent, 'amount_usd'>;

export type ForecastingFormDataAPI = Omit<
  ForecastingFormData,
  'total_events_budget_percentage' | 'events'
> & {
  events: ForecastingEventAPI[];
};

export type ForecastingInputsEvent = {
  name: string;
  startDate: string;
  endDate: string;
  percentageOfTotalEventsBudget: string;
};

export type ForecastingFormInputs = {
  campaignDuration: {startDate: string; endDate: string};
  costPerPageViewUsd: string;
  startPercentage: string;
  tofuPercentage: string;
  fundedPercentage: string;
  avgTofuAmountUsd: string;
  avgFundedAmountUsd: string;
  totalBudgetUsd: string;
  partnershipBudgetPercentage: string;
  targetRaiseUsd: string;
  events: ForecastingInputsEvent[];
};

export type DealForecastingRecommendedValues = {
  costPerPageView: number;
  tofuPercentage: number;
  avgFundedAmount: number;
  startPercentage: number;
  fundedPercentage: number;
  avgTofuAmount: number;
};

export enum DealForecastingMasks {
  DOLLAR = 'dollar',
  PERCENTAGE = 'percentage',
}
