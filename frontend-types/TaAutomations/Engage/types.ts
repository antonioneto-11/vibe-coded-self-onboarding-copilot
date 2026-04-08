export type Certificate = {
  id: number;
  shares?: number;
  investmentAmount?: number;
  pricePerShare?: number;
  source?: string;
  certificateNumber?: string;
  state?: string;
  issuedAt?: string;
  dealTitle?: string;
  date?: string;
  investorId?: number;
  subscriptionLink?: string;
  subscriptionAgreement?: string;
};

export type Holding = {
  id: number;
  securityType?: string;
  value?: number;
  shares?: number;
  updatedAt?: string;
  certificates?: Array<Certificate>;
};

export type HoldingTotals = {
  total_value: number;
  quantity: number;
};

export type SubscriptionAgreementResponse = {
  id: string;
  url: string;
};
