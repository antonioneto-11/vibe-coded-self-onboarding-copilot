import {baseURL, fetchWithAuth} from 'Utility/fetchAuth';
import type {PermissionsData} from 'Store/companiesStore';

export const getPermissionPlan = async (
  entity: string,
  policy: string
): Promise<PermissionsData> => {
  try {
    const url = `${baseURL}/plan_permissions`;
    let requestMetadata = {
      method: 'POST',
    };

    const formData: FormData = new FormData();
    formData.append('entity', entity);
    formData.append('policy', policy);

    if (formData) {
      requestMetadata = Object.assign(requestMetadata, {body: formData});
    }
    const response = await fetchWithAuth(url, requestMetadata);
    const data = await response.json();
    return data;
  } catch (error) {
    return error;
  }
};
