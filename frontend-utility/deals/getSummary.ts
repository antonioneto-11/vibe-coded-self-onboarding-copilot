import {ApiTarget} from 'Types/api';
import api from 'Utility/api';

export const getSummary = async (dealId: number) => {
  const response = await api.get(ApiTarget.V1, `deals/${dealId}/summary`);

  if (!response.ok) {
    const errorMessage = await response.json();

    throw new Error(errorMessage.error);
  }

  return response.json();
};
