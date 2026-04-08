import {invitationEmailStore} from 'Store/engage/issuer/Member/InvitationEmailStore';
import type {
  MagicLinkShareholder,
  TagsResponse,
} from 'Store/engage/issuer/ShareholdersStore';
import {get} from 'svelte/store';
import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {fetchWithAuth, originURL} from 'Utility/fetchAuth';
import {getCompanyIdFromUrl} from 'Utility/url';

const companyId = getCompanyIdFromUrl();

export const sendRequest = async (
  actionUrl: string,
  method: string,
  params?: object
) => {
  try {
    const url = actionUrl;
    const requestMetadata = {
      method: method,
      headers: {'content-type': 'application/json'},
    };

    if (params) {
      requestMetadata['body'] = JSON.stringify(params);
    }

    const response = await fetchWithAuth(url, requestMetadata);
    const json = await response.json();
    return json;
  } catch (error) {
    throw new Error(error);
  }
};

export const create = async (params: object) => {
  try {
    const url: URL = new URL(
      `/companies/${companyId}/shareholders/invite`,
      originURL
    );
    const val = await sendRequest(url.toString(), 'POST', params);

    return val;
  } catch (error) {
    return error;
  }
};

export const createBulkUpload = async (params: FormData): Promise<string[]> => {
  const url: URL = new URL(
    `/companies/${companyId}/shareholders/invite/bulk_upload`,
    originURL
  );

  let requestMetadata = {
    method: 'POST',
  };

  if (params) {
    requestMetadata = Object.assign(requestMetadata, {body: params});
  }

  try {
    const response = await fetchWithAuth(url.toString(), requestMetadata);

    const body = await response.json();
    if (response.ok) {
      return body.data;
    } else {
      throw new Error(body.errors);
    }
  } catch (error) {
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw new Error(
        'There was a problem uploading your file. Please verify your network connection and retry.'
      );
    }

    if (error instanceof SyntaxError) {
      throw new Error(
        'Something went wrong. Please try again later or contact support if the issue persists.'
      );
    }

    throw error;
  }
};

export const getMagicLink = async (): Promise<MagicLinkShareholder> => {
  try {
    const url: URL = new URL(
      `/companies/${companyId}/shareholders/invite/magic_link_params`,
      originURL
    );

    const {data, error} = await sendRequest(url.toString(), 'POST');
    if (error) {
      return error.message;
    }
    return data;
  } catch (error) {
    return error;
  }
};

export const createTags = async (
  params: FormData,
  invitationId: number
): Promise<TagsResponse> => {
  try {
    const requestMetadata = {
      method: 'POST',
    };

    if (params) {
      requestMetadata['body'] = params;
    }
    const url: URL = new URL(`/invitations/${invitationId}/tags`, originURL);
    const response = await fetchWithAuth(url.toString(), requestMetadata);
    const data = await response.json();
    return data;
  } catch (error) {
    return error;
  }
};

export const destroyTag = async (
  invitationId: number,
  tag: string
): Promise<string> => {
  try {
    const url: URL = new URL(
      `/invitations/${invitationId}/tags?tags=${tag}`,
      originURL
    );
    const response = await fetchWithAuth(url.toString(), {method: 'DELETE'});
    const data = await response.json();
    return data;
  } catch (error) {
    return error;
  }
};

export const updateMagicLinkUrl = (token: string, tags: Array<string>) => {
  const url: URL = new URL(`/invitations/${token}/view`, originURL);
  if (tags.length === 0) return url.toString();
  else {
    const tNames = encodeURIComponent(tags.join(','));
    return url.toString().concat(`?tnames=${tNames}`);
  }
};

export const sendInvitationReminder = async (
  companyId: number,
  shareholdersIds: number[]
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
): Promise<any> => {
  const url = `companies/${companyId}/shareholders/bulk_actions/send_reminder_email`;
  const payload = {
    shareholders_ids: shareholdersIds,
    subject: get(invitationEmailStore).subject,
    email_content: get(invitationEmailStore).body,
  };

  const response = await api.post(ApiTarget.V1, url, {
    headers: {'content-type': 'application/json'},
    body: JSON.stringify(payload),
  });

  return response;
};
