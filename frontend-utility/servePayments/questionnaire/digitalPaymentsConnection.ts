import {ApiTarget} from 'Types/api';

import api from 'Utility/api';
import {getDealIdFromUrl as dealId} from 'Utility/url';

export type DigitalPaymentsConnectionData = {
  connectAccountLink: string;
};

export const getData = async (): Promise<DigitalPaymentsConnectionData> => {
  try {
    const response = await api.get(
      ApiTarget.V1,
      `deals/${dealId()}/payment_onboarding/questionnaire/digital_payments_connection/data`
    );

    if (!response.ok)
      return Promise.reject(
        new Error('Something went wrong. Please try again later.')
      );

    return response.json();
  } catch (_error) {
    return Promise.reject(
      new Error('Something went wrong. Please try again later.')
    );
  }
};
