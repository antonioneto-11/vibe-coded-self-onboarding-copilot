import {fetchWithAuth} from 'Utility/fetchAuth';

export const reinvest = async (
  dealId: string | number,
  investorId: string | number
) => {
  const fetchOptions = {
    method: 'POST',
    headers: {'content-type': 'application/json'},
  };

  try {
    const response = await fetchWithAuth(
      `../../../deals/${dealId}/investors/${investorId}/reinvestment/create_reinvestment`,
      fetchOptions
    );
    if (!response.ok) {
      throw new Error(
        `${response.statusText} ${response.status}. Something went wrong.`
      );
    }

    const {data} = await response.json();

    return data;
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};
