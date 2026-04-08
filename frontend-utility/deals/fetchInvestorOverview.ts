import api from 'Utility/api';
import {ApiTarget} from 'Types/api';

export interface InvestorOverviewTotals {
  paid_count: number;
  amount: number;
}

export interface InvestorOverviewAttribute {
  amount: number;
  count: number;
  percentage_of_paid_volume: number;
  priority: string;
  urgency: {
    level: string;
    days_remaining: number;
    deadline: string;
  };
}

export type InvestorOverviewAttributes = {
  totals?: InvestorOverviewTotals;
} & Record<string, InvestorOverviewAttribute>;

interface InvestorOverviewResponse {
  data: {
    id: string;
    type: string;
    attributes: InvestorOverviewAttributes;
  };
}

export const fetchInvestorOverview = async (
  dealId: number
): Promise<InvestorOverviewAttributes> => {
  const data = await api.getJson<InvestorOverviewResponse>(
    ApiTarget.V1,
    `deals/${dealId}/investor_overview`
  );

  return data.data.attributes;
};
