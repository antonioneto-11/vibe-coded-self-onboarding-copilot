import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {camelizeKeys} from 'Utility/commons/transformKeys';

export type InvestorAutomationProps = {
  reviewAutomationEnabled: boolean;
  acceptanceAutomationEnabled: boolean;
  reviewAutomationAllowed: boolean;
  acceptanceAutomationAllowed: boolean;
};

export const getInvestorAutomationProps = async (
  dealId: number
): Promise<InvestorAutomationProps | null> => {
  try {
    const response = await api.get(
      ApiTarget.V1,
      `deals/${dealId}/settings/investor_automation`
    );
    if (response?.ok) {
      const responseData = await response.json();
      return camelizeKeys(responseData) as InvestorAutomationProps;
    } else if (response?.status === 403) {
      // Expected when user lacks permission; do not log.
      return null;
    } else {
      throw new Error(`Server Error: ${response?.status}`);
    }
  } catch (error) {
    console.error(error);
    return null;
  }
};
