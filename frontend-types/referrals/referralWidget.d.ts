export interface ReferralData {
  referralCode: string;
  referralUrl: string;
}

export interface ReferralStats {
  referralCode: string;
  totalClicks: number;
  totalConversions: number;
  totalRevenue: number;
  conversionRate: number;
  deals: DealStats[];
  recentConversions: Conversion[];
}

export interface DealStats {
  dealId: number;
  dealName: string;
  clicks: number;
  conversions: number;
}

export interface Conversion {
  id: number;
  dealName: string;
  refereeName: string;
  investmentAmount: number;
  occurredAt: string;
}
