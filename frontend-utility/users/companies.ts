import api from 'Utility/api';
import {ApiTarget} from 'Types/api';

const checkError = async (response): Promise<void> => {
  if (!response.ok) {
    const errorMessage = await response.json();

    throw new Error(errorMessage.message);
  }
};

export const getAllAccessibleCompanies = async () => {
  let result = [];
  let response = await api.get(ApiTarget.V1, 'users/accessible_companies');
  await checkError(response);

  const totalRecords = response.headers.get('X-Total');
  let jsonResponse = await response.json();

  let page = 2;
  while (result.length < Number(totalRecords)) {
    result = result.concat(jsonResponse.items);

    response = await api.get(
      ApiTarget.V1,
      `users/accessible_companies?page=${page}`
    );
    await checkError(response);
    jsonResponse = await response.json();
    page += 1;
  }

  return result;
};
