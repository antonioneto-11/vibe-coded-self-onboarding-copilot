import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {camelizeKeys} from 'Utility/commons/transformKeys';

type EligibleInvestorsResponse = {
  eligibleInvestorsCount: number;
};

export const getAcceptanceEligibleInvestors = async (
  dealId: number
): Promise<EligibleInvestorsResponse> => {
  const response = await api.getJson<EligibleInvestorsResponse>(
    ApiTarget.V1,
    `deals/${dealId}/settings/acceptance_automation/eligible_investors`
  );

  return camelizeKeys(response);
};
