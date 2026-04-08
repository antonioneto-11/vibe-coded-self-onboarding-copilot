import {get} from 'svelte/store';
import type {EmailDomain, EmailDomainData} from 'Store/senderVerificationStore';
import {currentCompanyId} from 'Store/senderVerificationStore';
import internalApi from 'Utility/internalApi';

export const addCustomDomain = async (
  data: EmailDomainData
): Promise<EmailDomain> => {
  const response = await internalApi.post(
    `companies/${get(currentCompanyId)}/sendgrid/domain/authenticate`,
    {
      body: JSON.stringify(data),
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
