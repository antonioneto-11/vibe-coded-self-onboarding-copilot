import type {
  CommunicationResponse,
  Communication,
} from 'Store/engage/issuer/CompanyCommunicationsStore';
import {fetchWithAuth} from 'Utility/fetchAuth';
import Composer from 'Components/Company/Communications/Composer.svelte';

const sendRequest = async (
  url: string,
  params: Communication,
  method: string
) => {
  const requestMetadata = {
    method: method,
    headers: {'content-type': 'application/json'},
  };
  const body = {
    company_communication: {
      id: params.id,
      title: params.title,
      html_content: params.htmlContent,
      json_email: params.jsonEmail,
      json_post: params.jsonPost,
      send_notification: params.sendNotification ? '1' : '0',
      shareholder_ids: params.shareholderIds,
      tagged_company_communications_attributes:
        params.taggedCompanyCommunicationsAttributes,
      latest_published_date: params.latestPublishedDate,
      share_with: params.shareWith,
      update_news_feed: params.updateNewsFeed,
    },
    timezone_offset: params.timeZoneOffset,
  };

  if (params.shareAt) {
    Object.entries(params.shareAt).forEach(([key, value]) => {
      body.company_communication[key] = value;
    });
  } else {
    body.company_communication['share_at'] = params.shareAt;
  }

  if (params) {
    requestMetadata['body'] = JSON.stringify(body);
  }

  const response = await fetchWithAuth(url, requestMetadata);

  return response;
};

export const sendData = async (
  params: Communication,
  method: string,
  action?: string | number
): Promise<CommunicationResponse | undefined> => {
  try {
    let url = `${window.location.origin}/companies/${params.companyId}/communications/`;
    if (action !== undefined) {
      url += action;
    }
    const response = await sendRequest(url, params, method);
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.indexOf('text/html') !== -1) {
      return undefined;
    }

    return await response.json();
  } catch (error) {
    throw new Error(error);
  }
};

export const debounce = (method: Function, delay: number) => {
  let timer: number | NodeJS.Timeout;
  return function () {
    clearTimeout(timer);
    timer = setTimeout(() => {
      method();
    }, delay);
  };
};

export type Labels = {
  header: string;
  subHeaderText: string;
  title: string;
  bodyLabel: string;
  icon: string;
};

export const STEPS = {
  compose_email: Composer,
  post_news_feed: Composer,
};

type LabelKinds = {
  [key: string]: Labels;
};

export const LABELS: LabelKinds = {
  compose_email: {
    header: 'Compose Email',
    subHeaderText:
      'Compose emails to your community members below using the editor. Select the members you want to send the email to as well as if you want to post it as a feed update, you will be able to edit the feed update before posting.',
    title: 'Subject Line',
    bodyLabel: 'Email Body',
    icon: 'fas fa-paper-plane fa-2x',
  },
  post_news_feed: {
    header: 'Post Feed Update',
    subHeaderText:
      'To post a feed update simply add a header and the update content below. Members will see your update when they log into the portal. ',
    title: 'Header',
    bodyLabel: 'Update',
    icon: 'far fa-newspaper fa-2x',
  },
};
