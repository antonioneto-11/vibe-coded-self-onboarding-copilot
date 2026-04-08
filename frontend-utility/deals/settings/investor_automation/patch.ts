import {ApiTarget} from 'Types/api';
import api from 'Utility/api';

export const patchInvestorAutomation = async (
  dealId: number,
  automationType: 'review' | 'acceptance',
  isAutomationEnabled: boolean
): Promise<{message: string}> => {
  const response = await api.patchJson<{message: string}>(
    ApiTarget.V1,
    `deals/${dealId}/settings/${automationType}_automation`,
    requestParams(automationType, isAutomationEnabled)
  );

  return response;
};

const requestParams = (
  automationType: 'review' | 'acceptance',
  isAutomationEnabled: boolean
) => {
  const automationKeys = {
    review: 'review_automation_enabled',
    acceptance: 'acceptance_automation_enabled',
  } as const;

  return {
    [automationKeys[automationType]]: isAutomationEnabled,
  };
};
