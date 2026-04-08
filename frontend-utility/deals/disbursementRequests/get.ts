import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {camelizeKeys} from 'Utility/commons/transformKeys';
import type {WarningResponse} from 'Types/warning';
import type {DisbursementRequestProjection} from 'Store/deals/progress/disbursementRequestsStore';

export const getProjection = async (
  dealId: number
): Promise<DisbursementRequestProjection> => {
  const response = await api.getJson<DisbursementRequestProjection>(
    ApiTarget.V1,
    `/deals/${dealId}/disbursement_requests/projection`
  );

  return camelizeKeys(response) as DisbursementRequestProjection;
};

export const getDisbursementRequestsWarnings = async (
  dealId: number
): Promise<WarningResponse> => {
  const response = await api.getJson<WarningResponse>(
    ApiTarget.V1,
    `deals/${dealId}/disbursement_requests/warnings`
  );

  return camelizeKeys(response) as WarningResponse;
};
