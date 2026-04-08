import api from 'Utility/api';
import {ApiTarget} from 'Types/api';

import {camelizeKeys, snakeCaseKeys} from 'Utility/commons/transformKeys';
import type {Verification506cRequest} from 'Types/deals/investors/verification506cRequests';

export const createVerification506c = async (
  dealId: number,
  investorId: number,
  params: Partial<Verification506cRequest>
): Promise<Verification506cRequest> => {
  const url = `deals/${dealId}/investors/${investorId}/verification_506c_request`;

  const payload = snakeCaseKeys(params);
  const response = await api.postJson<Verification506cRequest>(
    ApiTarget.V1,
    url,
    payload
  );

  return camelizeKeys(response);
};
