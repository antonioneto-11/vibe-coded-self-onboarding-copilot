import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {camelizeKeys} from 'Utility/commons/transformKeys';

export type SummaryItem = {
  label: string;
  highlighted: boolean;
  negative: boolean;
  value: number;
  description: string;
  link?: string;
  linkLabel?: string;
};

type SummaryResponse = {
  investmentProceeds: SummaryItem;
  feesAndAdjustments: SummaryItem;
  totalProceeds: SummaryItem;
  processingFees: SummaryItem;
  invoiceDeductions: SummaryItem;
  accountsReceivable: SummaryItem;
  upcomingAdspend: SummaryItem;
  otherReserves: SummaryItem;
  holdback: SummaryItem;
  paidOut: SummaryItem;
  availableForPayout: SummaryItem;
};

export const getSummaryData = async (
  dealId: number
): Promise<SummaryResponse> => {
  const response = camelizeKeys(
    await api.getJson(ApiTarget.V1, `deals/${dealId}/progress_page/summary`)
  ) as SummaryResponse;

  return response;
};
