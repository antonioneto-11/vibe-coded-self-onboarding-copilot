import {get} from 'svelte/store';
import {currentCompanyId} from 'Store/senderVerificationStore';
import internalApi from 'Utility/internalApi';

export const removeCustomDomain = async (
  domainAddress: string
): Promise<void> => {
  const response = await internalApi.delete(
    `companies/${get(currentCompanyId)}/sendgrid/domain`,
    {
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        domainAddress,
      }),
    }
  );

  if (!response.ok) {
    const error = await response.json();

    throw new Error(error.message || error.error);
  }
};
