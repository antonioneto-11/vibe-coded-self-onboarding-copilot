import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {alertStore} from 'Store/LocalAlertStore';

export const createHostname = async (
  companyId: number,
  domain: string,
  subdomain: string
): Promise<boolean> => {
  try {
    const params: string = JSON.stringify({domain, subdomain});
    const payload = {
      body: params,
      headers: {'Content-Type': 'application/json'},
    };

    const response = await api.post(
      ApiTarget.V1,
      `companies/${companyId}/domains`,
      payload
    );

    const data = await response.json();

    if (response.ok) {
      return true;
    } else {
      alertStore.setAlert({type: 'danger', message: data.error});
      return false;
    }
  } catch (error) {
    alertStore.setAlert({type: 'danger', message: error.message});
    return false;
  }
};
