import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {camelizeKeys} from 'Utility/commons/transformKeys';
import type {DisbursementRequest} from 'Store/deals/progress/disbursementRequestsStore';

export const postDisbursementRequest = async (
  dealId: number
): Promise<DisbursementRequest> => {
  const response = await api.postJson<DisbursementRequest>(
    ApiTarget.V1,
    `/deals/${dealId}/disbursement_requests`
  );

  return camelizeKeys(response);
};
