import type {
  CompanyIngestion,
  DetailsObject,
} from 'Store/engage/issuer/CompanyIngestionsStore';
import {baseURL, fetchWithAuth} from 'Utility/fetchAuth';

export const sendRequest = async (
  actionUrl: string,
  method: string,
  params?: FormData
): Promise<CompanyIngestion> => {
  const url = baseURL + actionUrl;
  const requestMetadata = {
    method: method,
  };

  if (params) {
    requestMetadata['body'] = params;
  }

  const response = await fetchWithAuth(url, requestMetadata);
  const data = await response.json();
  return data;
};

export const create = async (params: FormData): Promise<Response | void> => {
  try {
    await sendRequest('/company_ingestions', 'POST', params);
  } catch (error) {
    return error;
  }
};

export const queryDetails = async (
  actionUrl: string,
  method: string,
  params?: FormData
): Promise<DetailsObject> => {
  const url = baseURL + actionUrl;
  const requestMetadata = {
    method: method,
  };

  if (params) {
    requestMetadata['body'] = params;
  }

  const response = await fetchWithAuth(url, requestMetadata);
  const data = await response.json();
  return data;
};
