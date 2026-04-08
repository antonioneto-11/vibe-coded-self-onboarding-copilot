import type {CompanyEmployee} from 'Store/engage/issuer/CompanyAssociatesStore';
import {fetchWithAuth, originURL} from 'Utility/fetchAuth';
import {getCompanyIdFromUrl} from 'Utility/url';

export const sendRequest = async (
  actionUrl: string,
  method: string,
  params?: object
) => {
  try {
    const companyId = getCompanyIdFromUrl();
    const url: URL = new URL(`/companies/${companyId}/${actionUrl}`, originURL);
    const requestMetadata = {
      method: method,
      headers: {'content-type': 'application/json'},
    };

    if (params) {
      requestMetadata['body'] = JSON.stringify(params);
    }

    const response = await fetchWithAuth(url.toString(), requestMetadata);
    const data = await response.json();
    return data;
  } catch (error) {
    throw new Error(error);
  }
};

export const create = async (params: object): Promise<CompanyEmployee> => {
  try {
    const {data, error} = await sendRequest('/employees', 'POST', params);

    if (error) {
      return error.message;
    }
    return data.employee;
  } catch (error) {
    return error;
  }
};

export const edit = async (
  params: object,
  employeeId: number
): Promise<void> => {
  try {
    const response = await sendRequest(
      `/employees/${employeeId}`,
      'PATCH',
      params
    );

    return response;
  } catch (error) {
    return error;
  }
};

export const resendEmail = async (employeeId: number): Promise<string> => {
  try {
    const response = await sendRequest(
      `/employees/${employeeId}/resend_email`,
      'POST'
    );

    return response.data.message;
  } catch (error) {
    return error;
  }
};

export const destroy = async (employeeId: number): Promise<void> => {
  try {
    const response = await sendRequest(`/employees/${employeeId}/`, 'DELETE');

    return response;
  } catch (error) {
    return error;
  }
};
