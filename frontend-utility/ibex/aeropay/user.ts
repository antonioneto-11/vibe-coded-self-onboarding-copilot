import {fetchWithAuth} from 'Utility/fetchAuth';

export const create = async (subscriptionId: number) => {
  const fetchOptions = {
    method: 'POST',
    headers: {'content-type': 'application/json'},
  };

  try {
    const response = await fetchWithAuth(
      `/ibex/members/${subscriptionId}/aeropay/users`,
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
