export enum WarningType {
  AML = 'aml',
  REVIEW_FUNDING_GOALS_MET = 'review_funding_goals_met',
  ACCEPTANCE_FUNDING_GOALS_MET = 'acceptance_funding_goals_met',
  MINIMUM_FUNDING_CONDITIONS_MET = 'minimum_funding_conditions_met',
  FILING_DATE_THRESHOLD = 'filing_date_threshold',
  MAX_DISBURSEMENT_REQUESTS_PER_MONTH = 'max_disbursement_requests_per_month',
  EMAIL_CAMPAIGN_SCHEDULED = 'email_campaign_scheduled',
  FORM_C_END_DATE_PASSED = 'form_c_end_date_passed',
}

export type WarningResponse = {
  type?: WarningType;
  title?: string;
  message: string;
}[];
