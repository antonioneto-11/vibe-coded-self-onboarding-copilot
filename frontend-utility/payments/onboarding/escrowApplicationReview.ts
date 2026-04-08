import internalApi from 'Utility/internalApi';
import {getDealIdFromUrl as dealId} from 'Utility/url';
import {alerts} from 'Store/globalStore';
import type {OnboardingStage} from 'Store/servePaymentsStore';

export const backToEscrowAccountApplication =
  async (): Promise<OnboardingStage | null> => {
    try {
      const url = `deals/${dealId()}/escrow/application_review/revert`;
      const payload = {
        headers: {'Content-Type': 'application/json'},
      };

      const response = await internalApi.post(url, payload);

      const responseData = await response.json();

      return responseData.onboardingStage;
    } catch (_error) {
      alerts.add('danger', 'Something went wrong. Please try again');
      return null;
    }
  };
