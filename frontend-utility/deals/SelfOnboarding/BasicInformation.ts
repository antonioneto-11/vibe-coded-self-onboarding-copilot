import type {Address} from 'Types/address';
import type {ResponseWithDataError} from 'Utility/fetchAuth';
import {fetchWithAuth} from 'Utility/fetchAuth';

export type BasicInformationSetup = {
  id?: string;
  company_id: string;
  company_name: string;
  telephone?: string;
  title: string;
  offering_type: string;
  address: Address;
};

export type OfferingType = {
  label: string;
  value: string;
};

export const createDealSetup = async (body: BasicInformationSetup) => {
  const fetchOptions = {
    method: 'POST',
    body: JSON.stringify(body),
    headers: {'content-type': 'application/json'},
  };

  try {
    const response = await fetchWithAuth('/deals/setups', fetchOptions);
    return await processResponse(response);
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};

export const updateDealSetup = async (
  body: BasicInformationSetup,
  setupId: string
) => {
  const fetchOptions = {
    method: 'PUT',
    body: JSON.stringify(body),
    headers: {'content-type': 'application/json'},
  };

  try {
    const response = await fetchWithAuth(
      `/deals/setups/${setupId}/basic_information`,
      fetchOptions
    );
    return await processResponse(response);
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};

const processResponse = async (
  response: Response
): Promise<ResponseWithDataError> => {
  if (!response.ok && response.status === 500)
    throw new Error('Something went wrong.');

  const {data, error} = await response.json();

  if (error) throw new Error(error.message);

  return data;
};
