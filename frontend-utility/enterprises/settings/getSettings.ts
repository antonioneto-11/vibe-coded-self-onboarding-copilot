import internalApi from 'Utility/internalApi';
import {get} from 'svelte/store';
import type {EnterpriseSettings} from 'Types/Enterprise/settings';
import {currentEnterpriseId} from 'Store/enterpriseStore';
import {alerts} from 'Store/globalStore';

export const getSettings = async (): Promise<EnterpriseSettings> => {
  try {
    const response = await internalApi.get(
      `enterprises/${get(currentEnterpriseId)}/settings/general`,
      {headers: {'Content-Type': 'application/json'}}
    );

    const enterpriseSettings = (await response.json()) as EnterpriseSettings;

    return enterpriseSettings;
  } catch (error) {
    alerts.add('danger', error.message, true, true);

    throw error;
  }
};
