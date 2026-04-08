import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {camelizeKeys} from 'Utility/commons/transformKeys';
import type {WarningResponse} from 'Types/warning';

export const getInvestorAutomationWarnings = async (
  dealId: number
): Promise<WarningResponse> => {
  const response = await api.getJson<WarningResponse>(
    ApiTarget.V1,
    `deals/${dealId}/settings/investor_automation/warnings`
  );

  return camelizeKeys(response);
};
