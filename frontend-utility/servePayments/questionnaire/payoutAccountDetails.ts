import {ApiTarget} from 'Types/api';

import api from 'Utility/api';
import {getDealIdFromUrl as dealId} from 'Utility/url';

interface PayoutAccount {
  transitNumber?: string;
  routingNumber?: string;
  institutionNumber?: string;
  confirmAccountNumber?: string;
  country?: string;
}

export const update = async (payoutAccount: PayoutAccount) => {
  try {
    const payload = {
      method: 'POST',
      body: body(payoutAccount),
      headers: {'Content-Type': 'application/json'},
    };

    const response = await api.post(
      ApiTarget.V1,
      `deals/${dealId()}/payment_onboarding/questionnaire/payout_account_details/submit`,
      payload
    );

    const {data, error} = await response.json();

    if (!response.ok) return Promise.reject(new Error(error.message));

    return data;
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};

const body = (payoutAccount: PayoutAccount) => {
  if (payoutAccount.transitNumber) {
    payoutAccount.routingNumber =
      payoutAccount.transitNumber + payoutAccount.institutionNumber;
    delete payoutAccount.transitNumber;
    delete payoutAccount.institutionNumber;
  }

  delete payoutAccount.confirmAccountNumber;

  return JSON.stringify(payoutAccount);
};

export const getData = async (): Promise<PayoutAccount> => {
  try {
    const response = await api.get(
      ApiTarget.V1,
      `deals/${dealId()}/payment_onboarding/questionnaire/payout_account_details/data`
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
