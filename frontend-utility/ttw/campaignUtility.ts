import {getTemplates} from 'Utility/companies/templates';
import {get} from 'svelte/store';
import {
  currentCompanyId,
  currentCampaign,
  updateCampaignEmails,
  analytics,
} from 'Store/ttw/campaignStore';
import {alertStore} from 'Store/LocalAlertStore';
import type {TemplateListResponse} from 'Types/Editor/template';
import type {Page} from 'Types/pages/pagesTypes';
import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {camelizeKeys, snakeCaseKeys} from 'Utility/commons/transformKeys';
import * as yup from 'yup';
import type {
  TtwCampaign,
  UpdatePageParams,
  AnalyticsResponse,
  CampaignAnalytics,
  Legend,
  CampaignAnalyticsResponse,
} from 'Types/Ttw/TtwTypes';
import {dollarsToString} from 'Utility/formatters/currency';
import KnowMoreImage from '../../../assets/images/create-ttw-campaign.png';
import {type CarouselItem} from 'Types/common/carouselType';

export const AnalyticsChartTypes = {
  LINEAR: 'linear',
  PIE: 'pie',
};

export const CampaignPaths = [
  'analytics',
  'overview',
  'landing-page',
  'select',
  'emails',
  'reservation-table',
];

const setColors = (colors: string[], index: number) => {
  if (index >= colors.length) {
    return colors[index - colors.length];
  }
  return colors[index];
};

export const buildLegends = (
  labels: string[],
  series: number[],
  colors: string[]
): Legend[] => {
  return labels.map((key: string, index: number) => {
    const amountInDollars = dollarsToString(series[index], {
      removeZeroCents: true,
    });

    return {
      name: key,
      amount: `$${amountInDollars}`,
      color: setColors(colors, index),
    };
  });
};

export const CAMPAIGN_ANALYTICS: CampaignAnalytics = {
  reservationAmount: {
    title: 'Reservation Amt',
    secondaryValue: 'reservationAmount',
    thirdValue: 'averageAmount',
    thirdLabel: 'avg. amount',
    moneyValue: true,
    tooltip: 'Total amount reserved by reservation holders.',
  },
  totalReservations: {
    title: 'Total Reservations',
    secondaryValue: 'totalReservations',
    thirdValue: 'conversionRate',
    thirdLabel: 'conversion rate',
    moneyValue: false,
    tooltip: 'Number of people who have completed the reservation process.',
  },
  totalIncomplete: {
    title: 'Incomplete',
    secondaryValue: 'totalIncomplete',
    thirdValue: undefined,
    thirdLabel: undefined,
    moneyValue: false,
    tooltip:
      'Number of users that started the reservation process but did not complete it. You may want to reach out to them to take action.',
  },
  totalLead: {
    title: 'Total Lead',
    secondaryValue: 'totalLead',
    thirdValue: undefined,
    thirdLabel: undefined,
    moneyValue: false,
    tooltip: 'Number of users that entered their email address.',
  },
  totalTraffic: {
    title: 'Total Traffic',
    secondaryValue: 'totalTraffic',
    thirdValue: undefined,
    thirdLabel: undefined,
    moneyValue: false,
    tooltip: 'Number of unique visitors to the reservation site.',
  },
};

export const getCampaignCardDetails = (
  analytics: CampaignAnalyticsResponse
) => ({
  reservationAmount: {
    title: 'Reservation',
    value: analytics?.reservationAmount,
  },
  conversionRate: {
    title: 'Conversion rate',
    value: analytics?.conversionRate,
  },
  totalLead: {
    title: 'People interested',
    value: analytics?.totalLead,
  },
  totalTraffic: {
    title: 'Total traffic',
    value: analytics?.totalTraffic,
  },
});

export const Sections = {
  OVERVIEW: 'Overview',
  CAMPAIGN_SETTINGS: 'Campaign settings',
  EMAILS: 'Emails',
  LANDING_PAGE: 'Landing page',
  RESERVATION_TABLE: 'Reservations table',
};

export const TtwSources = {
  PORTAL: 'Contacts portal',
  CAMPAIGNS: 'Reservation campaigns',
};

export const templateNameSchema = yup.object({
  templateName: yup
    .string()
    .required('You must provide a name for the template'),
});

export const getTemplateList = async (
  type = 'ttw'
): Promise<TemplateListResponse> => {
  try {
    const response = await getTemplates(type, get(currentCompanyId));

    return response;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
    return {
      public: [],
      private: [],
    };
  }
};

export const updateCampaignPage = async (
  params: UpdatePageParams
): Promise<Page> => {
  try {
    const updateParams = {
      ...params,
      draftJsonContent: params.jsonContent,
      customizedFromEditor: true,
    };

    const url = `ttw/campaigns/${get(currentCampaign).id}/page`;
    const response = await api.patchJson(
      ApiTarget.V1,
      url,
      snakeCaseKeys(updateParams)
    );

    currentCampaign.set({
      ...get(currentCampaign),
      customizedFromEditor: true,
    });

    return camelizeKeys(response as Page);
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
    return {};
  }
};

export const getCampaignEmailPage = async (
  kind: string,
  renderMode?: string
): Promise<Page> => {
  try {
    const url = `ttw/campaigns/${
      get(currentCampaign).id
    }/emails/${kind}/page?render_mode=${renderMode}`;

    const pageResponse = (await api.getJson(ApiTarget.V1, url)) as Page;

    return camelizeKeys(pageResponse || {});
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
    return {};
  }
};

export const getCampaignAnalytics = async (): Promise<void> => {
  try {
    const url = `ttw/campaigns/${get(currentCampaign).id}/analytics`;

    const analyticsResponse = camelizeKeys(
      await api.getJson(ApiTarget.V1, url)
    ) as AnalyticsResponse;

    analytics.set(analyticsResponse);
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
  }
};

export const updateCampaignEmailPage = async (
  campaignEmailId: number,
  htmlContent: string,
  jsonContent: string | object,
  renderMode?: string
): Promise<Page> => {
  try {
    const params = {
      htmlContent,
      jsonContent,
      customizedFromEditor: true,
    };

    const url = `ttw/campaigns/${
      get(currentCampaign).id
    }/emails/${campaignEmailId}/page?render_mode=${renderMode}`;
    const response = await api.patchJson(
      ApiTarget.V1,
      url,
      snakeCaseKeys(params)
    );

    return camelizeKeys(response as Page);
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
    return {};
  }
};

export const saveCampaignEmailPage = async (
  campaignEmailId: number,
  emailType: string,
  emailSubject: string,
  emailContent: {htmlFile: string; jsonFile: string | object},
  renderMode?: string
): Promise<Page> => {
  const updatedPage = await updateCampaignEmailPage(
    campaignEmailId,
    emailContent.htmlFile,
    emailContent.jsonFile,
    renderMode
  );

  await updateCampaignEmails([
    {
      kind: emailType,
      subject: emailSubject,
      edited: true,
    },
  ]);

  return updatedPage;
};

export const onboardingPathsMap = {
  analytics: Sections.OVERVIEW,
  overview: Sections.CAMPAIGN_SETTINGS,
  emails: Sections.EMAILS,
  'landing-page': Sections.LANDING_PAGE,
  'reservation-table': Sections.RESERVATION_TABLE,
};

export const getPostLaunchOverviewLinks = (campaign: TtwCampaign) => [
  {
    label: 'Campaign name',
    value: campaign.name,
    testId: 'campaign-name',
    copyToClipboard: false,
  },
  {
    label: 'Tags',
    value: campaign.tags,
    testId: 'campaign-tags',
    copyToClipboard: false,
  },
  {
    label: 'GTM',
    value: campaign.gtmTag,
    testId: 'campaign-gtm',
    copyToClipboard: false,
  },
  {
    label: 'Redirect link after reservation closes',
    value: campaign.redirectLink,
    testId: 'campaign-redirect-url',
    copyToClipboard: false,
  },
  {
    label: 'Reservation link',
    value: campaign.reservationLink,
    testId: 'campaign-reservation-link',
    copyToClipboard: true,
  },
];

export const redirectToHome = () => {
  window.location.replace('/v2/home');
};

export const carouselItems: CarouselItem[] = [
  {
    id: 1,
    title: 'Tools that make landing page creation easy',
    subtitle:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type.",
    image: KnowMoreImage,
  },
  {
    id: 2,
    title: 'Create campaigns before committing to a deal',
    subtitle:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type.",
    image: KnowMoreImage,
  },
  {
    id: 3,
    title: 'New deal experience',
    subtitle:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type.",
    image: KnowMoreImage,
  },
];

export const getQrCode = async (id: number): Promise<string> => {
  const url = `ttw/campaigns/${id}/qr_code`;
  try {
    const response = await api.getJson(ApiTarget.V1, url);
    return response as string;
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong trying to get the QR code: ${error?.message}`,
    });
    return null;
  }
};
