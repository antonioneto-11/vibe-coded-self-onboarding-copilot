import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import {getDealIdFromUrl as dealId} from 'Utility/url';

export const createNewSecurityPrice = async (securityPriceData: {
  amount: string;
  active_at: string;
  funded_by?: string;
}): Promise<void> => {
  const response = await api.put(
    ApiTarget.Internal,
    `deals/${dealId()}/settings/price_changes`,
    {
      body: JSON.stringify(securityPriceData),
      headers: {
        'Content-Type': 'application/json',
      },
    }
  );

  if (!response.ok) {
    const {error, message} = await response.json();

    throw new Error(error || message);
  }
};

export const patchSecurityPrice = async (
  securityPriceId: number | string,
  fundedBy: string
): Promise<void> => {
  const response = await api.patch(
    ApiTarget.Internal,
    `deals/${dealId()}/settings/security_price/${securityPriceId}`,
    {
      body: JSON.stringify({funded_by: fundedBy}),
      headers: {'Content-Type': 'application/json'},
    }
  );

  if (!response.ok) {
    const {error, message} = await response.json();

    throw new Error(error || message);
  }
};

export const cancelPriceChange = async () => {
  const response = await api.delete(
    ApiTarget.Internal,
    `deals/${dealId()}/settings/price_changes`
  );

  if (!response.ok) {
    const {error, message} = await response.json();

    throw new Error(error || message);
  }
};
