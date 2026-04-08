import {fetchWithAuth} from 'Utility/fetchAuth';

export const credentials = async (subscriptionId: number) => {
  const fetchOptions = {
    method: 'GET',
  };

  try {
    const response = await fetchWithAuth(
      `/ibex/members/${subscriptionId}/aeropay/fast_links`,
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
