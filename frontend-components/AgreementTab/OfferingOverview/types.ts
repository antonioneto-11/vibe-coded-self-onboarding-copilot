export type OfferingDetails = {
  id: string;
  editable: boolean;
  title: string;
  kind: string;
  state: string;
  security_type: string;
  currency: string;
  price_per_security: string;
  funding_goal?: string;
  minimum_raise_amount?: string;
  minimum_investment_amount?: string;
  maximum_investment_amount?: string;
  subs_in_ca: boolean;
  subs_in_us: boolean;
  subs_int: boolean;
  exemptions: Exemptions;
  alloy_search_enabled: string;
  security_types: string[];
  currencies: string[];
};

type Exemptions = {
  private_issuer: boolean;
  accredited_investor_ca: boolean;
  accredited_investor_us: boolean;
  minimum_investment: boolean;
  family_and_friends: boolean;
};

export enum LinkPosition {
  START = 'START',
  END = 'END',
}
