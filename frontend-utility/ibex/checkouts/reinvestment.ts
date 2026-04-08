import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import type {ReinvestmentInfo} from 'Types/InvestorFlow/reinvestment';
import {camelizeKeys} from 'Utility/commons/transformKeys';
import type {Investor} from 'Utility/investorFlow/entity';
import {receiveMultiPartInvestorSuccess} from 'Store/InvestorFlowStore';
import {writable} from 'svelte/store';

export const reinvestmentInfo = writable<ReinvestmentInfo>(undefined);
export const closeReinvestmentFlow = writable<boolean>(false);

export const getReinvestmentInfo = async (
  dealId: number,
  investorId: number
): Promise<void> => {
  try {
    const response = await api.getJson<ReinvestmentInfo>(
      ApiTarget.V1,
      `deals/${dealId}/investors/${investorId}/reinvest`
    );

    reinvestmentInfo.set(camelizeKeys(response));
  } catch (error) {
    console.error(error);
  }
};

export const startReinvestmentFlow = async (
  dealId: string,
  investorId: number
): Promise<void> => {
  try {
    const response = await api.postJson<Investor>(
      ApiTarget.V1,
      `deals/${dealId}/investors/${investorId}/reinvest`
    );

    receiveMultiPartInvestorSuccess(response);
  } catch (error) {
    console.error(error);
  }
};
