import internalApi from 'Utility/internalApi';
import {get} from 'svelte/store';
import type {EnterpriseSettings} from 'Types/Enterprise/settings';
import {currentEnterpriseId} from 'Store/enterpriseStore';

export const updateSettings = async (
  settings: EnterpriseSettings
): Promise<EnterpriseSettings> => {
  const response = await internalApi.put(
    `enterprises/${get(currentEnterpriseId)}/settings/general`,
    {
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        name: settings.name,
        phone: settings.phone,
        domain: settings.domain,
        bcc_email: settings.bcc_email,
      }),
    }
  );

  if (!response.ok) {
    const errorMessage = await response.json();

    throw new Error(errorMessage.message);
  }

  const enterpriseSettings = (await response.json()) as EnterpriseSettings;

  return enterpriseSettings;
};
