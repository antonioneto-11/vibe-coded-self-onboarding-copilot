import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import type {
  InvestorData,
  InvestorResponse,
} from 'Types/investor/investorTypes';
import {camelizeKeys} from 'Utility/commons/transformKeys';

export const getInvestor = async (
  dealId: number,
  investorId: number
): Promise<InvestorData> => {
  const whitelistedDomain = document.location.href;

  const payload: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      'X-DEALMAKER-DOMAIN': whitelistedDomain,
    },
  };

  const body = await api.getJson<InvestorResponse>(
    ApiTarget.V1,
    `deals/${dealId}/investors/${investorId}`,
    payload
  );

  return mapInvestorResponse(body);
};

const mapInvestorResponse = (response: InvestorResponse): InvestorData => {
  return camelizeKeys(response);
};
