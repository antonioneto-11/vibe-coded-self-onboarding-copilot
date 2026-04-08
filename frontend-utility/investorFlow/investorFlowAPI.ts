import type {
  Investor,
  Deal,
  Recaptcha,
  InvestorOtpAccessLink,
  PersonalInfo,
  ExperimentResponse,
} from 'Utility/investorFlow/entity';
import api, {getUTMParameters, getSessionHeaders} from 'Utility/api';
import {splitName} from 'Utility/investorFlow/splitName';
import {get} from 'svelte/store';
import {deal, dealId} from 'Store/InvestorFlowStore';
import type {RequestOptions} from 'Types/api';
import {ApiTarget} from 'Types/api';

const whitelistedDomain = document.location.href;

export type PostInvestorParams = PersonalInfo & {
  baseUrl: URL;
  dealId: string;
  recaptcha_token: string;
  recaptcha_invisible: boolean;
  tags: string[];
  invitation_uid: string;
};

export type PatchUpdateInvestorParams = {
  baseUrl: URL;
  dealId: string;
  investment_amount?: number;
  token: string;
  referrer_email?: string;
  incentive_code?: string;
};

const response = async (r: Response) => {
  if (r && r.ok) {
    return r.json();
  } else {
    const json = await r.json();
    throw new Error(json['error'] || 'Bad Request');
  }
};

const error = async (e: Error) => {
  throw new Error(e.message || 'Something went wrong');
};

export const apiGetDeal = async (
  baseUrl: URL,
  dealId: string
): Promise<Deal> => {
  const api = baseUrl ? `${baseUrl}/deals/${dealId}` : `/api/deals/${dealId}`;
  return fetch(api, {
    method: 'GET',
    headers: {
      accept: 'application/vnd.dealmaker-embed_v1+json',
      'X-DEALMAKER-DOMAIN': whitelistedDomain,
    },
  })
    .then(response)
    .catch(error);
};

export const apiGetOtpAccessLink = async (
  baseUrl: URL,
  dealId: string,
  investorId: string,
  recaptcha_token: string,
  recaptcha_invisible: boolean
): Promise<InvestorOtpAccessLink> => {
  const api = baseUrl
    ? `${baseUrl}/deals/${dealId}/investors/${investorId}/otp_access_link`
    : `/api/deals/${dealId}/investors/${investorId}/otp_access_link`;

  return fetch(api, {
    method: 'GET',
    headers: {
      accept: 'application/vnd.dealmaker-embed_v1+json',
      'X-DEALMAKER-DOMAIN': whitelistedDomain,
      'g-recaptcha-response': recaptcha_token,
      'g-recaptcha-invisible': recaptcha_invisible?.toString(),
    },
  })
    .then(response)
    .catch(error);
};

export const apiPostInvestor = async (
  params: PostInvestorParams
): Promise<Investor> => {
  const {
    first_name = '',
    last_name = '',
    name,
    email,
    tags,
    phone: phone_number,
    investment_amount,
    recaptcha_token,
    recaptcha_invisible,
    baseUrl,
    dealId,
    invitation_uid,
    promotional_marketing_consent,
    sms_marketing_consent,
  } = params;

  const api = baseUrl
    ? `${baseUrl}/deals/${dealId}/investors`
    : `/api/deals/${dealId}/investors`;

  // If name is provided via single input field, split it into first and last name.
  const [firstName = first_name, lastName = last_name] = splitName(name, false);

  // Get UTM parameters as headers
  const utmHeaders = getUTMParameters();
  const sessionHeaders = await getSessionHeaders();

  const payload: RequestInit = {
    method: 'POST',
    headers: {
      accept: 'application/vnd.dealmaker-embed_v1+json',
      'X-DEALMAKER-DOMAIN': whitelistedDomain,
      'g-recaptcha-response': recaptcha_token,
      'g-recaptcha-invisible': recaptcha_invisible.toString(),
      'Content-Type': 'application/json',
      ...utmHeaders, // Merge UTM headers
      ...sessionHeaders, // Merge session headers
    },
    body: JSON.stringify({
      first_name: firstName,
      last_name: lastName,
      email,
      tags,
      phone_number,
      investment_amount,
      invitation_uid,
      promotional_marketing_consent,
      sms_marketing_consent,
    }),
  };

  return fetch(api, payload).then(response).catch(error);
};

export const apiPatchUpdateInvestor = async (
  params: PatchUpdateInvestorParams
): Promise<Investor> => {
  const api = params.baseUrl
    ? `${params.baseUrl}/deals/${params.dealId}/investors`
    : `/api/deals/${params.dealId}/investors`;

  const payload: RequestInit = {
    method: 'PATCH',
    headers: {
      accept: 'application/vnd.dealmaker-embed_v1+json',
      'X-DEALMAKER-DOMAIN': whitelistedDomain,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      token: params.token,
      investment_amount: params.investment_amount,
      referrer_email: params.referrer_email,
      incentive_code: params.incentive_code,
    }),
  };

  return fetch(api, payload).then(response).catch(error);
};

export const apiGetSiteKey = async (baseUrl: URL): Promise<Recaptcha> => {
  const api = baseUrl
    ? `${baseUrl}/recaptcha/sitekey`
    : '/api/recaptcha/sitekey';
  return fetch(api, {
    method: 'GET',
    headers: {
      accept: 'application/vnd.dealmaker-embed_v1+json',
    },
  })
    .then(response)
    .catch(error);
};

export const apiVerifyScore = async (baseUrl: URL, token: string) => {
  const api = baseUrl
    ? `${baseUrl}/recaptcha/verifyscore`
    : '/api/recaptcha/verifyscore';
  return fetch(api, {
    method: 'POST',
    headers: {
      accept: 'application/vnd.dealmaker-embed_v1+json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      response_token: token,
    }),
  })
    .then(response)
    .catch(error);
};

/**
 * Parses query parameters to build forceGroup object
 * Looks for parameters in format: ?force_group_{experiment_name}={experiment_group}
 * Example: ?force_group_social_login=display_social_login
 * Returns: { social_login: 'display_social_login' }
 */
const parseForceGroupFromQueryParams = (): Record<string, string> => {
  const urlParams = new URLSearchParams(window.location.search);
  const forceGroup: Record<string, string> = {};

  for (const [key, value] of urlParams.entries()) {
    if (key.startsWith('force_group_')) {
      const experimentName = key.replace('force_group_', '');
      forceGroup[experimentName] = value;
    }
  }

  return forceGroup;
};

export const startExperiment = async (): Promise<void> => {
  try {
    const currentDealId = get(dealId);
    const url = `/deals/${currentDealId}/product_page/start_experiment`;

    // Parse forceGroup from query parameters
    const forceGroup = parseForceGroupFromQueryParams();
    const payload = {force_group: forceGroup};

    const options: RequestOptions = {
      anonymous: true,
    };

    const response = await api.postJson<ExperimentResponse>(
      ApiTarget.V1,
      url,
      payload,
      {},
      options
    );
    if (response.success) {
      deal.update(deal => ({
        ...deal,
        experiments: {
          ...(deal.experiments || {}),
          ...response.experiments,
        },
      }));
    }
  } catch (error) {
    console.error(error);
  }
};

export const startCheckoutExperiments = async (
  dealUid: string,
  investorId: number
): Promise<void> => {
  try {
    const url = `deals/${dealUid}/checkout/start_experiments`;
    const payload = {
      investor_id: investorId,
    };

    const response = await api.postJson<ExperimentResponse>(
      ApiTarget.V1,
      url,
      payload
    );
    if (response.success) {
      deal.update(deal => ({
        ...deal,
        experiments: {
          ...(deal.experiments || {}),
          investor_conversion_stepped_navigation:
            response.experiments?.investor_conversion_stepped_navigation,
        },
      }));
    }
  } catch (error) {
    console.error(error);
  }
};

export const startAmountSelectionExperiment = async (
  dealUid: string,
  investorId: number
): Promise<void> => {
  const url = `deals/${dealUid}/product_page/amount_selection/start_experiment`;
  const payload = {investor_id: investorId};
  const options: RequestOptions = {
    anonymous: true,
  };

  try {
    const response = await api.postJson<ExperimentResponse>(
      ApiTarget.V1,
      url,
      payload,
      {},
      options
    );

    if (response?.success) {
      deal.update(deal => ({
        ...deal,
        experiments: {
          ...(deal.experiments || {}),
          amount_selection_updates:
            response.experiments.amount_selection_updates,
        },
      }));
    }
  } catch (error) {
    console.error(error);
  }
};

export const startInvestorConfirmationExperiment = async (
  dealUid: string,
  investorId: number
): Promise<void> => {
  const url = `deals/${dealUid}/checkout/start_investor_confirmation_experiment`;
  const payload = {
    investor_id: investorId,
  };

  try {
    const response = await api.postJson<ExperimentResponse>(
      ApiTarget.V1,
      url,
      payload
    );

    if (response.success) {
      deal.update(deal => ({
        ...deal,
        experiments: {
          ...(deal.experiments || {}),
          investor_checkout_rega_accreditation_new:
            response.experiments?.investor_checkout_rega_accreditation_new,
        },
      }));
    }
  } catch (error) {
    console.error(error);
  }
};

export const apiGetAdditionalDocumentAttachmentUrl = async (
  investorId: number,
  additionalDocumentId: number
): Promise<string> => {
  try {
    const response = await api.getJson<string>(
      ApiTarget.V1,
      `investors/${investorId}/additional_document_attachment_url/${additionalDocumentId}`
    );
    return response;
  } catch (_error) {
    throw new Error('Error retrieving document url');
  }
};
