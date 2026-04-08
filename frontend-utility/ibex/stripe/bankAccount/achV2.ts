import {getStripeClient} from 'Utility/stripe';
import type {SetupIntent} from 'Store/stripe/BankAccountsStore';
import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {get} from 'svelte/store';
import {deal, investor} from 'Store/ibex/checkouts/investorCheckoutStore';

export type PreparationResult = {
  clientSecret?: string;
  name?: string;
};

export type CollectionResult = {
  status?: string;
};

export type ConfirmationResult = SetupIntent;

export const prepare = async (subscriptionId: number) => {
  try {
    const response = await api.getJson(
      ApiTarget.V1,
      `deals/${get(deal)?.id}/investor/${
        get(investor)?.id
      }/subscription/${subscriptionId}/payments/ach/bank_account_setup_intent`
    );

    return response;
  } catch {
    return Promise.reject(
      new Error('Something went wrong. Please try again later.')
    );
  }
};

export const collectAccountDetails = async (
  preparationResult: PreparationResult
) => {
  const stripe = getStripeClient();

  return new Promise((resolve, reject) => {
    stripe
      .collectBankAccountForSetup({
        clientSecret: preparationResult.clientSecret,
        params: {
          payment_method_type: 'us_bank_account',
          payment_method_data: {
            billing_details: {
              name: preparationResult.name,
            },
          },
        },
      })
      .then(({setupIntent, error}) => {
        if (error) {
          return reject(new Error(error.message));
        } else {
          return resolve(setupIntent);
        }
      })
      .catch(() =>
        reject(new Error('Something went wrong. Please try again later.'))
      );
  });
};

export const confirmSetupIntent = async (clientSecret: string) => {
  const stripe = getStripeClient();

  try {
    const result = await stripe.confirmUsBankAccountSetup(clientSecret, {
      expand: ['payment_method'],
    });

    if (result.error) {
      return Promise.reject(new Error(result.error.message));
    }

    return result.setupIntent;
  } catch {
    return Promise.reject(
      new Error('Something went wrong. Please try again later.')
    );
  }
};
