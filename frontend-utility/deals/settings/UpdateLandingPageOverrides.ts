import type {ResponseWithDataError} from 'Utility/fetchAuth';
import {fetchWithAuth} from 'Utility/fetchAuth';

export const updatePresetAmounts = async (
  body: FormData
): Promise<{message: string}> => {
  const fetchOptions = {
    method: 'PUT',
    body: body,
  };

  try {
    const response = await fetchWithAuth(
      '../landing_page_overrides/preset_amounts',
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
