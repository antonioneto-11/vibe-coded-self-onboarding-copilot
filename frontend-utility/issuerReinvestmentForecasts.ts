import api from 'Utility/api';
import {ApiTarget} from 'Types/api';

export const contactSales = async (
  forecastId: number
): Promise<{success: boolean}> => {
  return await api.postJson(
    ApiTarget.Internal,
    `issuer_reinvestment_forecasts/${forecastId}/contact_sales`
  );
};
