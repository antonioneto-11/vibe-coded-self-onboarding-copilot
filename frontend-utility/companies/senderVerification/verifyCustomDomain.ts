import {get} from 'svelte/store';
import type {EmailDomain} from 'Store/senderVerificationStore';
import {currentCompanyId} from 'Store/senderVerificationStore';
import internalApi from 'Utility/internalApi';

export const verifyCustomDomain = async (
  domainAddress: string,
  setupContact: string
): Promise<EmailDomain> => {
  const response = await internalApi.put(
    `companies/${get(currentCompanyId)}/sendgrid/domain/validate`,
    {
      body: JSON.stringify({
        domainAddress,
        setupContact,
      }),
      headers: {'Content-Type': 'application/json'},
    }
  );

  if (!response.ok) {
    const error = await response.json();

    throw new Error(error.message || error.error);
  }

  const domain = (await response.json()) as EmailDomain;

  return domain;
};
