import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {alerts} from 'Store/globalStore';
export const trackInvestorActivity = async (
  dealId: number,
  investorId: number
): Promise<void> => {
  try {
    const url = `deals/${dealId}/investors/${investorId}/verifications/track_investor_activity`;
    const payload = {
      headers: {'Content-Type': 'application/json'},
    };

    await api.post(ApiTarget.V1, url, payload);
  } catch (error) {
    alerts.add('danger', error.message);
  }
};
