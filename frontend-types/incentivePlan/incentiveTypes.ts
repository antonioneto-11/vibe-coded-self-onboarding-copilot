type EffectiveTier = {
  id: number;
  incentive_percentage: number;
  end_at: string;
  funded_by: string;
  created_at: string;
  updated_at: string;
};

type Price = {
  amount: number;
  amount_cents: number;
  currency: string;
};

export type IncentivePlanDeal = {
  full_price: Price;
  final_price: Price;
  effective_tier?: EffectiveTier;
  incentive_plan: IncentivePlanData;
};

export type IncentivePlanInvestor = {
  full_number_of_securities: number;
  saved_investment_amount: number;
} & IncentivePlanDeal;

export type IncentiveLabelData = {
  savedAmount: number;
  discount?: number;
};

export type IncentivePlanData = {
  id: number;
  humanized_index: number;
  deal_id: number;
  plan_type: string;
  funded_by_offset?: number;
  active_at: string;
  created_at?: string;
  updated_at?: string;
  tiers?: IncentivePlanTierData[];
};

export enum IncentiveTierStatus {
  COMPLETE = 'complete',
  UPCOMING = 'upcoming',
  ACTIVE = 'active',
}

export type IncentivePlanTierData = {
  id?: number;
  start_at?: string;
  end_at?: string;
  created_at?: string;
  updated_at?: string;
  funded_by?: string;
  incentive_percentage?: string;
  humanized_index?: number;
  status?: IncentiveTierStatus;
  _delete?: boolean;
};

export type TimeIncentivePlansPayload = {
  items: IncentivePlanData[];
};
