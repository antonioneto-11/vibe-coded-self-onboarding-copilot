export type UserDetails = {
  phoneLast4?: string;
  validPhone: boolean;
  guest: boolean;
  newInvestor: boolean;
  token: string;
  email?: string;
  signInUrl: string;
  invitationUrl?: string;
  tags?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  utm_custom?: string;
  investor_id: number;
  deal_id: number;
};
