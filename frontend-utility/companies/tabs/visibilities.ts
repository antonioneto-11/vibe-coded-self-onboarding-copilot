import {fetchWithAuth, originURL} from 'Utility/fetchAuth';
import {alerts} from 'Store/globalStore';
import type {Tabs, Response} from 'Store/engage/issuer/TabVisibilitiesStore';
import {getCompanyIdFromUrl} from 'Utility/url';

const formData: FormData = new FormData();
const companyId = getCompanyIdFromUrl();

interface CustomTabEvent {
  detail: {
    data: {[key: string]: string};
    isValid: boolean;
  };
}

type TabDetailsPayload = {
  name: string;
  label: string;
  editable: boolean;
};

type TabDetailsObject = {
  [key: string]: TabDetailsPayload;
};

export const OPTIONS: string[] = [
  'Public',
  'Followers & Shareholders',
  'Only Shareholders',
  'Off',
];

export const optionType = {
  Public: ['visitors', 'followers', 'shareholders'],
  'Followers & Shareholders': ['followers', 'shareholders'],
  'Only Shareholders': ['shareholders'],
  Off: ['nobody'],
};

export const tabDetails: TabDetailsObject = {
  newsfeed: {
    name: 'News Feed',
    label: 'Collection of your past news releases',
    editable: true,
  },
  purchases: {
    name: 'Investments',
    label: 'Let users see past investments',
    editable: false,
  },
  documents: {
    name: 'Documents',
    label: 'Documents you want to share',
    editable: true,
  },
  faqs: {
    name: 'FAQs',
    label: 'Common questions, and your answers',
    editable: true,
  },
  shareholder_actions: {
    name: 'Shareholder Actions',
    editable: false,
    label:
      'Shareholder actions only available to shareholders and DMTA companies',
  },
  activedeal: {
    name: 'Invest Now Button',
    label: 'Button to invest now on news feed',
    editable: true,
  },
  dividends: {
    name: 'Dividends',
    label:
      'This tab that is available only for shareholders and appears when the company has the DMTA',
    editable: false,
  },
};

export const getTabVisibilities = async (): Promise<Tabs> => {
  const fetchOptions = {
    method: 'GET',
    headers: {'content-type': 'application/json'},
  };

  try {
    const url: URL = new URL(`/companies/${companyId}/tabs_rules`, originURL);
    const response = await fetchWithAuth(url.toString(), fetchOptions);
    const data = await response.json();

    return data;
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};

export const scopeUpdate = async (body: FormData): Promise<Response> => {
  const fetchOptions = {
    method: 'POST',
    body: body,
  };

  try {
    const url: URL = new URL(
      `/companies/${companyId}/tab_visibility`,
      originURL
    );
    const response = await fetchWithAuth(url.toString(), fetchOptions);
    const {data, error} = await response.json();

    if (!response.ok) return await Promise.reject(new Error(error.message));
    return data;
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};

export const onSubmit = async (event: CustomTabEvent): Promise<void> => {
  if (event?.detail?.isValid) {
    let errorsPresent = false;

    const allPromises = Object.entries(event?.detail?.data).map(
      async ([key, value]) => {
        formData.append('tab_visibility[tab]', key);
        formData.append(
          'tab_visibility[user_type]',
          JSON.stringify(optionType[value])
        );

        try {
          await scopeUpdate(formData);
        } catch (_error) {
          errorsPresent = true;
        }
      }
    );

    await Promise.all(allPromises);

    if (errorsPresent) {
      alerts.add(
        'danger',
        'Tab visibility cannot be updated by this user',
        true,
        true
      );
    } else {
      alerts.add('success', 'Your changes have been saved.');
    }
  }
};
