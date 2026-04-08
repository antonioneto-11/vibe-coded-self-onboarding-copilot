export type OfferingDetails = {
  id: string;
  editable: boolean;
  title: string;
  security_type: string;
  price_per_security: string;
  price_per_security_formatted: string;
  funding_goal?: string;
  investment_proceeds_goal?: string;
  minimum_raise_amount?: string;
  minimum_raise_amount_formatted?: string;
  minimum_investment_amount?: string;
  minimum_investment_amount_formatted?: string;
  maximum_investment_amount?: string;
  maximum_investment_amount_formatted?: string;
  security_price: string;
  kyc_aml: string;
  accept_investors_from: string;
};
