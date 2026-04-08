import {getEnvironmentVariable} from 'Utility/document';

const createStripeClient = (options?: {
  stripeAccountId?: string;
  publishableKey?: string;
}) => {
  const publicKey =
    options?.publishableKey ||
    getEnvironmentVariable('SVELTE_APP_STRIPE_PUBLIC_KEY');

  return window.Stripe(publicKey, {
    ...(options?.stripeAccountId && {stripeAccount: options.stripeAccountId}),
    betas: ['blocked_card_brands_beta_2'],
  });
};

export const getStripeClient = () => createStripeClient();

/**
 * Returns a Stripe instance scoped to a Connect account.
 * Use when confirming or collecting payment details for resources
 * that belong to the connected account (e.g. dividend funding bank SetupIntent).
 */
export const getStripeClientForConnectAccount = (
  stripeAccountId: string,
  publishableKey?: string
) => createStripeClient({stripeAccountId, publishableKey});
