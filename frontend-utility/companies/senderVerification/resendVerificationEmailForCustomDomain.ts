import {get} from 'svelte/store';
import {currentCompanyId} from 'Store/senderVerificationStore';
import internalApi from 'Utility/internalApi';

export const resendVerificationEmailForCustomDomain = async (
  domainAddress: string,
  setupContact: string
): Promise<void> => {
  const response = await internalApi.post(
    `companies/${get(currentCompanyId)}/sendgrid/domain/resend_email`,
    {
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        domainAddress,
        setupContact,
      }),
    }
  );

  if (!response.ok) {
    const error = await response.json();

    throw new Error(error.message || error.error);
  }
};
