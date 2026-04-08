import type {CompanyQuestion} from 'Store/engage/issuer/CompanyQuestionsStore';
import {baseURL, fetchWithAuth, originURL} from 'Utility/fetchAuth';

interface CompanyQuestionResponse {
  question?: CompanyQuestion;
  message?: string;
}

export const sendRequest = async (
  actionUrl: string,
  method: string,
  params?: object,
  useOrigin = false
) => {
  const url = `${useOrigin ? originURL : baseURL}${actionUrl}`;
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

export const create = async (
  companyId: number,
  params: object
): Promise<CompanyQuestionResponse> => {
  try {
    const {data, error} = await sendRequest(
      `/companies/${companyId}/company_questions`,
      'POST',
      params,
      true
    );

    if (error) {
      return error;
    }
    return data;
  } catch (error) {
    return error;
  }
};

export const updateQuestion = async (
  companyId: number,
  params: object,
  questionId: number
): Promise<CompanyQuestionResponse> => {
  try {
    const {data, error} = await sendRequest(
      `/companies/${companyId}/company_questions/${questionId}`,
      'PATCH',
      params,
      true
    );

    if (error) {
      return error.message;
    }
    return data;
  } catch (error) {
    return error;
  }
};

export const destroy = async (
  companyId: number,
  questionId: number
): Promise<CompanyQuestionResponse> => {
  try {
    const {data, error} = await sendRequest(
      `/companies/${companyId}/company_questions/${questionId}`,
      'DELETE',
      null,
      true
    );

    if (error) {
      return error;
    }
    return data;
  } catch (error) {
    return error;
  }
};
