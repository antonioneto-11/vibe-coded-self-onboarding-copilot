import type {ResponseWithDataError} from 'Utility/fetchAuth';
import {fetchWithAuth} from 'Utility/fetchAuth';

export type Deal = {
  id?: string;
  company_id?: string;
  type_of_issuer?: string;
  issuer_exchange?: string;
};

export type IssuerType = {
  label: string;
  value: string;
};

export type IssuerExchange = {
  label: string;
  value: string;
};

export const updateAgreement = async (
  body: object,
  dealId: string
): Promise<{message: string}> => {
  const fetchOptions = {
    method: 'POST',
    body: JSON.stringify(body),
    headers: {'content-type': 'application/json'},
  };

  try {
    const response = await fetchWithAuth(
      `/deals/${dealId}/update_agreement`,
      fetchOptions
    );

    if (!response.ok && response.status === 500)
      throw new Error('Something went wrong.');

    const {data, error}: ResponseWithDataError = await response.json();

    if (error) throw new Error(error.message);

    return data;
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};
