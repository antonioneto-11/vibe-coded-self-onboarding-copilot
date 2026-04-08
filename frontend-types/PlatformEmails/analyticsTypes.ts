import type {Stat} from 'Types/EmailActivities/emailActivitiesTypes';

export type AnalyticsResponse = {
  global: Stat;
  overview: Stat;
  introductionEmail?: Stat;
  manualEmail?: Stat;
  funnelStartReminder?: Stat;
  midFunnelReminder?: Stat;
  endOfFunnelReminder?: Stat;
  paymentReminderEmail?: Stat;
  paymentFailureEmail?: Stat;
  paymentConfirmationEmail?: Stat;
  warrantExpiryReminder?: Stat;
  documentReminderEmail?: Stat;
  nextStepsEmail?: Stat;
  acceptanceEmail?: Stat;
  resetSignature?: Stat;
  refundEmail?: Stat;
  accessLink?: Stat;
  paymentInstructions?: Stat;
  microdepositEmail?: Stat;
  closingCampaignEmail?: Stat;
  closingOptOutEmail?: Stat;
  materialChangeEmail?: Stat;
  accreditationDocumentsReminder?: Stat;
  resetAgreement?: Stat;
  [key: string]: Stat | undefined;
};

export type JourneyGrouping = {
  journeyKey: string;
  journeyTitle: string;
  stepKinds: string[];
};

export type JourneyGroupings = Record<string, JourneyGrouping>;

type RawJourneyGrouping = {
  journey_key: string;
  journey_title: string;
  step_kinds: string[];
};

export type RawAnalyticsResponse = {
  items: AnalyticsResponse;
  journey_groupings: Record<string, RawJourneyGrouping>;
};
