/**
 * Investment status enum based on investment_status.en.yml main_status values
 */
export enum InvestmentStatus {
  INVESTMENT_STARTED = 'Investment started',
  COMMITTED = 'Committed',
  PAYMENT_RECEIVED = 'Payment received',
  IN_REVIEW = 'In review',
  PROCESSED = 'Processed',
  COMPLETE = 'Complete',
  INVESTMENT_CANCELLED = 'Investment cancelled',
}
