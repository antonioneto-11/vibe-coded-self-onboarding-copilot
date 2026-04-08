import {ApiTarget} from 'Types/api';
import api from 'Utility/api';

export const uploadSupportingDocument = async (
  dealId: number,
  file: File
): Promise<Response> => {
  const body = new FormData();

  body.append('file', file);

  return api.post(
    ApiTarget.Internal,
    `deals/${dealId}/agreements/supporting_documents`,
    {body}
  );
};

export const uploadTermsAndConditions = async (
  dealId: number,
  file: File
): Promise<Response> => {
  const body = new FormData();

  body.append('file', file);

  return api.post(
    ApiTarget.Internal,
    `deals/${dealId}/agreements/terms_and_conditions`,
    {body}
  );
};
