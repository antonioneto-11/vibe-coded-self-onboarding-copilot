import {get} from 'svelte/store';
import type {EmailDomain} from 'Store/senderVerificationStore';
import {currentCompanyId} from 'Store/senderVerificationStore';
import internalApi from 'Utility/internalApi';

export const listDomains = async (): Promise<EmailDomain[]> => {
  const response = await internalApi.get(
    `companies/${get(currentCompanyId)}/sendgrid/domains`,
    {
      headers: {'Content-Type': 'application/json'},
    }
  );

  if (!response.ok) {
    const error = await response.json();

    throw new Error(error.message || error.error);
  }

  const domains = (await response.json()) as EmailDomain[];

  return domains;
};
