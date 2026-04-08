import {baseURL, fetchWithAuth} from 'Utility/fetchAuth';

export const sendRequest = async (
  actionUrl: string,
  method: string,
  params?: object
) => {
  try {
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
  } catch (error) {
    throw new Error(error);
  }
};

export const create = async (params: object): Promise<{message: string}> => {
  try {
    const {data, error} = await sendRequest('/company_metrics', 'POST', params);

    if (error) {
      return error;
    }
    return data;
  } catch (error) {
    return error;
  }
};

export const updateMetric = async (
  params: object,
  metricId: number
): Promise<{message: string}> => {
  try {
    const {data, error} = await sendRequest(
      `/company_metrics/${metricId}`,
      'PATCH',
      params
    );

    if (error) {
      return error;
    }
    return data;
  } catch (error) {
    return error;
  }
};

export const destroy = async (metricId: number): Promise<{message: string}> => {
  try {
    const {data, error} = await sendRequest(
      `/company_metrics/${metricId}`,
      'DELETE'
    );

    if (error) {
      return error;
    }
    return data;
  } catch (error) {
    return error;
  }
};
