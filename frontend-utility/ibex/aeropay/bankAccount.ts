import {fetchWithAuth} from 'Utility/fetchAuth';

export const createBankAccount = async (
  subscriptionId: number,
  body: object
) => {
  const fetchOptions = {
    method: 'POST',
    body: JSON.stringify(body),
    headers: {'content-type': 'application/json'},
  };

  try {
    const response = await fetchWithAuth(
      `/ibex/members/${subscriptionId}/aeropay/bank_accounts`,
      fetchOptions
    );
    if (!response.ok) {
      throw new Error(
        `${response.statusText} ${response.status}. Something went wrong.`
      );
    }

    return await response.json();
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};
