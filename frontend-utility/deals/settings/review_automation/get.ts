import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {camelizeKeys} from 'Utility/commons/transformKeys';

type EligibleInvestorsResponse = {
  eligibleInvestorsReviewCount: number;
};

export const getReviewEligibleInvestors = async (
  dealId: number
): Promise<EligibleInvestorsResponse> => {
  const response = await api.getJson<EligibleInvestorsResponse>(
    ApiTarget.V1,
    `deals/${dealId}/settings/review_automation/eligible_investors`
  );

  return camelizeKeys(response);
};
