export type PaymentsProgress = {
  is_qualification_questionnaire_complete: boolean;
  is_payout_account_info_complete: boolean;
  is_connected_with_stripe: boolean;
};

export const initialPaymentsProgress: PaymentsProgress = {
  is_qualification_questionnaire_complete: false,
  is_payout_account_info_complete: false,
  is_connected_with_stripe: false,
};
