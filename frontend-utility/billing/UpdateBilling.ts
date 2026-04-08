import {fetchWithAuth} from 'Utility/fetchAuth';

interface BillingParams {
  deal: {
    terms_of_service: boolean;
    invoicing_email: string;
  };
  payments_email: string;
}

export const update = async (body: BillingParams) => {
  const fetchOptions = {
    method: 'PATCH',
    body: JSON.stringify(body),
    headers: {'content-type': 'application/json'},
  };

  try {
    const response = await fetchWithAuth('billing', fetchOptions);
    const {data, error} = await response.json();

    if (!response.ok) return Promise.reject(new Error(error.message));

    return data;
  } catch {
    return Promise.reject(
      new Error('Something went wrong. Please try again later.')
    );
  }
};
