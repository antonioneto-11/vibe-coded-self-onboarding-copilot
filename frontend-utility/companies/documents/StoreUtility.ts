import {sendRequest} from 'Utility/sendRequest';
import type {Response} from 'Utility/sendRequest';
import {getCompanyIdFromUrl} from 'Utility/url';

export const uploadDocument = async (
  params: FormData,
  type: string
): Promise<Response> => {
  try {
    const companyId = getCompanyIdFromUrl();

    const response = await sendRequest(
      `/companies/${companyId}/documents/${type}`,
      'POST',
      params,
      true
    );
    return response;
  } catch (error) {
    throw new Error(error);
  }
};

export const updateDocument = async (
  params: FormData,
  documentId: number
): Promise<Response> => {
  try {
    const companyId = getCompanyIdFromUrl();

    const response = await sendRequest(
      `/companies/${companyId}/documents/${documentId}`,
      'PUT',
      params,
      true
    );
    return response;
  } catch (error) {
    throw new Error(error);
  }
};
