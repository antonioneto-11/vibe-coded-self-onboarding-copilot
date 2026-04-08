import type {ResponseWithDataError} from 'Utility/fetchAuth';
import {fetchWithAuth} from 'Utility/fetchAuth';
import {ApiTarget} from 'Types/api';
import api from 'Utility/api';

export const update = async (body: FormData): Promise<{message: string}> => {
  const fetchOptions = {
    method: 'PUT',
    body: body,
  };

  try {
    const response = await fetchWithAuth('../appearances', fetchOptions);

    if (!response.ok && response.status === 500)
      throw new Error('Something went wrong.');

    const {data, error}: ResponseWithDataError = await response.json();

    if (error) throw new Error(error.message);

    return data;
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};

export const updateScriptTagEnvironment = async (
  isProduction: boolean,
  dealId: number
): Promise<void> => {
  const response = await api.put(
    ApiTarget.V1,
    `deals/${dealId}/script_tag_environment`,
    {
      body: JSON.stringify({is_production: isProduction}),
      headers: {'Content-Type': 'application/json'},
    }
  );

  if (!response?.ok) {
    const responseData = await response.json();

    throw new Error(responseData ? responseData.error : 'Server Error');
  }
};
