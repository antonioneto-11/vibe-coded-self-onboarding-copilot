import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {ExternalVerification} from 'Types/deals/investors/ExternalVerification/types';
import {camelizeKeys} from 'Utility/commons/transformKeys';

export const createExternalVerification = async (
  dealId: number,
  investorId: number,
  investorProfileId: number,
  email: string
): Promise<ExternalVerification> => {
  const url = `deals/${dealId}/investors/${investorId}/external_verifications`;
  const payload = {
    body: JSON.stringify({
      investor_profile_id: investorProfileId,
      email: email,
    }),
    headers: {'Content-Type': 'application/json'},
  };

  const response = await api.post(ApiTarget.V1, url, payload);
  const responseData = await response.json();

  if (response?.ok) {
    return camelizeKeys(responseData);
  } else {
    throw new Error(responseData ? responseData.error : 'Server Error');
  }
};
