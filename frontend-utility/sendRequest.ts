import {baseURL, fetchWithAuth, originURL} from 'Utility/fetchAuth';

export type Response = {
  message?: string;
  error?: string;
};

export const sendRequest = async (
  actionUrl: string,
  method: string,
  params?: FormData,
  useOrigin = false
): Promise<Response> => {
  const url = `${useOrigin ? originURL : baseURL}${actionUrl}`;

  const requestMetadata = {
    method: method,
    body: params,
  };

  const response = await fetchWithAuth(url, requestMetadata);
  const data = await response.json();
  return data;
};
