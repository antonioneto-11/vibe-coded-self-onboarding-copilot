import {fetchWithAuth} from 'Utility/fetchAuth';
import {alerts} from 'Store/globalStore';

export const getMandateId = async (
  subscriptionId: number,
  paymentMethodId: string
) => {
  const fetchOptions = {
    method: 'GET',
    headers: {'content-type': 'application/json'},
  };

  try {
    const response = await fetchWithAuth(
      `/ibex/members/${subscriptionId}/stripe/bank_accounts/${paymentMethodId}/mandate`,
      fetchOptions
    );

    if (!response.ok)
      return Promise.reject(
        new Error('Something went wrong. Please try again later.')
      );

    const json = await response.json();

    return json.mandateId;
  } catch {
    return Promise.reject(
      new Error('Something went wrong. Please try again later.')
    );
  }
};

export const showMicrodepositsVerificationNotice = (investorEmail: string) => {
  alerts.add(
    'success',
    `We received your request to connect a bank account using micro-deposit verification, and sent an email with next steps to ${investorEmail}. Please follow the steps in the email to pay with this bank account.`,
    false,
    true
  );
};
