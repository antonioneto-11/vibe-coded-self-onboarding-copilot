export type InvestmentPreviewResponse = {
  base_share_price: {
    amount: number;
    amount_cents: number;
    currency: string;
    formatted_amount: string;
  };
  base_shares: number;
  final_shares: number;
  volume_bonus_shares: number;
  total_shares: number;
  tiers: string[];
  merchandise: string[];
  base_investment_amount: {
    amount: number;
    amount_cents: number;
    currency: string;
    formatted_amount: string;
  };
  final_investment_amount: {
    amount: number;
    amount_cents: number;
    currency: string;
    formatted_amount: string;
  };
  minimum_investment_amount: {
    amount: number;
    amount_cents: number;
    currency: string;
    formatted_amount: string;
  } | null;
  unlocked_volume_tier_id: number;
  valid: boolean;
  messages: string[];
};
