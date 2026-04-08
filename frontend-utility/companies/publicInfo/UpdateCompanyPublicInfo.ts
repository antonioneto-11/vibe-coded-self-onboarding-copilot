import {baseURL, fetchWithAuth, originURL} from 'Utility/fetchAuth';
import type {
  CompanyPublicInfoData,
  PublicInfoData,
} from 'Store/engage/issuer/CompanyPublicInfoStore';
import {getCompanyIdFromUrl} from 'Utility/url';
type ResponseData = {
  message?: string;
};

export const socialLinks: Array<string> = [
  'linkedin',
  'twitter',
  'facebook',
  'instagram',
  'youtube',
  'spotify',
];

export const sendRequest = async (
  actionUrl: string,
  method: string,
  params?: CompanyPublicInfoData
): Promise<PublicInfoData | ResponseData> => {
  const url = baseURL + actionUrl;
  const requestMetadata = {
    method: method,
    headers: {'content-type': 'application/json'},
  };

  if (params) {
    requestMetadata['body'] = JSON.stringify(params);
  }
  const response = await fetchWithAuth(url, requestMetadata);
  const data = await response.json();
  return data;
};

export const updateCompanyInfo = async (
  body: CompanyPublicInfoData
): Promise<ResponseData> => {
  try {
    const companyId = getCompanyIdFromUrl();
    const url: URL = new URL(
      `/companies/${companyId}/company_public_info`,
      originURL
    );
    const response = await fetchWithAuth(url.toString(), {
      method: 'POST',
      body: JSON.stringify(body),
      headers: {'Content-Type': 'application/json'},
    });
    const data = (await response.json()) as ResponseData;
    return data;
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};
