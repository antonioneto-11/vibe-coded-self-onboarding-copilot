import {fetchWithAuth} from 'Utility/fetchAuth';
import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {UserDetails} from 'Types/session/userDetails';
import {pagePush} from 'Store/session/existingLoginStore';
import {loading} from 'Store/loadingStore';
import {otpVerification} from 'Store/session/otpVerificationStore';
import type {Channel} from 'Store/session/otpVerificationStore';
import {get} from 'svelte/store';
import {alertStore} from 'Store/LocalAlertStore';
import {SignInPages} from 'Utility/session/existingLogin';

type VerifyResponse = {
  data?: {
    success: boolean;
    redirect_url: string;
  };
  error?: {
    message: string;
  };
};

type IssueTokenResponse = {
  data: {
    success: boolean;
    result: {
      access_token: string;
      token_type: string;
      expires_in: number;
      created_at: number;
    };
  };
};

export type GenerateTokenResponse = {
  data?: {
    success: boolean;
  };
  error?: {
    message: string;
  };
};

// We would use same method for embedded and non-embedded mode.
export const createOtpByTokenEmbedded = (
  token: string,
  channel: Channel
): Promise<GenerateTokenResponse> => {
  return api.postJson<GenerateTokenResponse>(
    ApiTarget.Controller,
    'users/authentications/generate_token',
    {token, channel}
  );
};

export const handleOtpCreation = async (
  userDetails: UserDetails,
  channel: Channel,
  signinPage: string,
  fallbackPage: string = SignInPages.EXISTING_SIGN_IN
): Promise<void> => {
  try {
    loading.set(true);
    const {token} = userDetails;
    const response = await createOtpByTokenEmbedded(token, channel);
    if (response?.data?.success) {
      otpVerification.set({...get(otpVerification), channel});
      get(pagePush)(signinPage);
      alertStore.clear();
    } else {
      throw new Error(response.error.message);
    }
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: error.message,
    });
    get(pagePush)(fallbackPage);
  } finally {
    loading.set(false);
  }
};

export const verifyOtpByTokenEmbedded = (
  token: string,
  code?: string,
  channel?: Channel
): Promise<IssueTokenResponse> => {
  return api.postJson<IssueTokenResponse>(
    ApiTarget.Controller,
    'users/authentications/issue_token',
    {token, code, channel}
  );
};

export const verifyOtpByToken = (
  token: string,
  code: string,
  channel: Channel
): Promise<VerifyResponse> => {
  const fetchOptions = {
    method: 'POST',
    body: JSON.stringify({
      token,
      code,
      channel,
    }),
    headers: {'Content-Type': 'application/json'},
  };

  return fetchWithAuthWrapper(
    '/users/authentications/verify_token',
    fetchOptions
  );
};

export const fetchWithAuthWrapper = async (
  url: string,
  fetchOptions: RequestInit
): Promise<VerifyResponse> => {
  try {
    const response = await fetchWithAuth(url, fetchOptions);
    const body = await response.json();
    if (!response.ok) {
      const {error} = body;

      throw new Error(error.message);
    }

    return body;
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};
