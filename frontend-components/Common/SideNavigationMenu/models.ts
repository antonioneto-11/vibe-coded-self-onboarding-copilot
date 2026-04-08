import type {OnboardingStage} from 'Store/servePaymentsStore';

export type OfflinePaymentProgress = {
  isBankInformationComplete: boolean;
  isBeneficiaryInformationComplete: boolean;
};

export type Deal = {
  id: number;
  kind: 'reg_a' | 'reg_cf'; // #TODO: Add the remaining kinds.
  title: string;
  price_per_security: string;
  security_type: string;
  minimum_raise_amount_cents: string;
  has_terms_and_conditions: boolean;
  onboarding_stage: OnboardingStage;
  offline_payment_progress: OfflinePaymentProgress;
  has_ancillary_fee: boolean;
  state: 'active' | 'amending' | 'close' | 'draft' | 'ending';
  page_url_configured: boolean;
  shw_onboarding_enabled: boolean;
};
