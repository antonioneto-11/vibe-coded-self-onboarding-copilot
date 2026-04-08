import type {User} from 'Store/engage/issuer/CompanyStore';
import type {Stat} from 'Types/EmailActivities/emailActivitiesTypes';
import type {
  ApexAxisChartSeries,
  ApexNonAxisChartSeries,
} from 'apexcharts/types';
import type {SurveySchema} from 'Types/Survey';

export type TtwReservationContactInformation = {
  name?: string;
  phone?: string;
  email?: string;
};

export type TtwReservation = {
  id?: number;
  email?: string;
  name?: string;
  phone?: string;
  reservationAmount?: string;
  campaign?: TtwCampaign;
  user?: User;
  investorProfileId?: number;
  state?: number;
  country?: string;
  incompleteAt?: string;
  completeAt?: string;
  customFormResponse?: CustomFormResponse;
};

export type CustomFormResponse = {
  [key: string]: unknown;
};

export type ReservationSteps =
  | 'contact-information'
  | 'authentication-flow'
  | 'reservation-amount'
  | 'reservation-profile'
  | 'survey'
  | 'reservation-complete';

// Testing the waters (TTW) campaigns
export type TtwCampaign = {
  id?: number;
  name?: string;
  state?: string;
  tags?: string[];
  gtmTag?: string;
  editPageLink?: string;
  redirectLink?: string;
  closeDate?: string;
  emailConfigured?: boolean;
  campaignUrl?: string;
  launchDate?: string;
  pageAssigned?: boolean;
  customizedFromEditor?: boolean;
  subdomainEnabled?: boolean;
  pageId?: number;
  companyName?: string;
  enabledEmailsEdited?: boolean;
  emails?: CampaignEmail[];
  thumbnail?: string;
  analytics?: CampaignAnalyticsResponse;
  reservationLink?: string;
  kind?: string;
  surveyEnabled?: boolean;
  customFormDefinition?: SurveySchema;
  destinationSite?: string;
  nameRequired?: boolean;
  phoneRequired?: boolean;
};

export type CampaignEmail = {
  id?: number;
  subject?: string;
  kind?: string;
  enabled?: boolean;
  edited?: boolean;
};

export enum CampaignState {
  DRAFT = 'draft',
  LAUNCHED = 'launched',
  CLOSED = 'closed',
}

export type EmailsConfiguration = {
  name: string;
  title: string;
  subText: string;
  isChecked: boolean;
};

export type EmailType =
  | 'introductionEmail'
  | 'oneDayReminderEmail'
  | 'twoDayReminderEmail'
  | 'sevenDayReminderEmail'
  | 'confirmationEmail';

export type GTMEventData = {
  email?: string;
  amount?: string;
  first_name?: string;
  last_name?: string;
  phone?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  campaignId?: string;
};

export type UpdatePageParams = {
  htmlContent?: string;
  jsonContent?: string;
  name?: string;
};

export const EmailTypes = {
  CONFIRMATION_EMAIL: 'confirmation_email',
  INTRODUCTION_EMAIL: 'introduction_email',
  ONE_DAY_REMINDER_EMAIL: 'one_day_reminder_email',
  SEVEN_DAY_REMINDER_EMAIL: 'seven_day_reminder_email',
  TWO_DAY_REMINDER_EMAIL: 'two_day_reminder_email',
};

export type CampaignAnalyticSeries = {
  name: string;
  data: {key: string; value: number}[];
};

export type ReservationByChannel = {
  [key: string]: number;
};

export type AnalyticsResponse = {
  campaignAnalytics: CampaignAnalyticsResponse;
  reservationsAndIncomplete: CampaignAnalyticSeries[];
  reservationsFunnel: CampaignAnalyticSeries[];
  reservationByChannel: ReservationByChannel;
};

export type CampaignAnalyticsResponse = {
  reservationAmount: number;
  totalReservations: number;
  totalIncomplete: number;
  totalLead: number;
  totalTraffic: number;
  averageAmount: number;
  conversionRate: string;
};

export type CampaignAnalyticsItem = {
  title: string;
  secondaryValue: string;
  thirdValue: string | undefined;
  thirdLabel: string | undefined;
  moneyValue: boolean;
  tooltip?: string;
};

export type CampaignAnalytics = {
  [key: string]: CampaignAnalyticsItem;
};

export type TtwEmailsAnalytics = {
  global: Stat;
  overview: Stat;
  introductionEmail?: Stat;
  oneDayReminderEmail?: Stat;
  twoDayReminderEmail?: Stat;
  sevenDayReminderEmail?: Stat;
  confirmationEmail?: Stat;
};

export type RawAnalyticsResponse = {
  items: TtwEmailsAnalytics;
};

export type Legend = {
  name: string;
  amount: string;
  color: string;
};

export type AnalyticsData = {
  series?: ApexAxisChartSeries | ApexNonAxisChartSeries;
  categories?: string[];
  colors?: string[];
  labels?: string[];
  showDefaultLegend?: boolean;
  legends?: Legend[];
  formatter?: (value: string) => string;
};

export type RequiredFields = {
  name: boolean;
  phone: boolean;
};
