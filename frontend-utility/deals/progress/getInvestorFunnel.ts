import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {alerts} from 'Store/globalStore';

export const investorFunnel = async (dealId: number) => {
  try {
    const response = await api.getJson(
      ApiTarget.V1,
      `deals/${dealId}/progress_page/`
    );

    return response;
  } catch (error) {
    alerts.add('danger', error.message);
    return null;
  }
};
