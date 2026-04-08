import {getStripeClient} from 'Utility/stripe';
import type {SetupIntent} from 'Store/stripe/BankAccountsStore';
import {getMandateId} from 'Utility/ibex/stripe/bankAccount';
import api from 'Utility/api';
import {ApiTarget} from 'Types/api';
import {get} from 'svelte/store';
import {deal, investor} from 'Store/ibex/checkouts/investorCheckoutStore';

export type PreparationResult = {
  clientSecret?: string;
  name?: string;
  email?: string;
};

export type ConfirmationBody = {
  payment_method_id: string;
};

export type ConfirmationResult = SetupIntent;

export const prepare = async (subscriptionId: number) => {
  try {
    const response = await api.getJson(
      ApiTarget.V1,
      `deals/${get(deal)?.id}/investor/${
        get(investor)?.id
      }/subscription/${subscriptionId}/payments/acss/bank_account_setup_intent`
    );
    return response;
  } catch {
    return Promise.reject(
      new Error('Something went wrong. Please try again later.')
    );
  }
};

export const confirmSetupIntent = (
  preparationResult: PreparationResult
): Promise<ConfirmationResult> => {
  const stripe = getStripeClient();

  return new Promise((resolve, reject) => {
    stripe
      .confirmAcssDebitSetup(preparationResult.clientSecret, {
        payment_method: {
          billing_details: {
            name: preparationResult.name,
            email: preparationResult.email,
          },
        },
        expand: ['payment_method'],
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

export const sendEmailConfirmation = async (
  dealId: number,
  investorId: number,
  body: ConfirmationBody
) => {
  const fetchOptions = {
    body: JSON.stringify(body),
    headers: {'content-type': 'application/json'},
  };

  try {
    const response = await api.post(
      ApiTarget.V1,
      `deals/${dealId}/investors/${investorId}/payments/acss/confirmations`,
      fetchOptions
    );

    const json = await response.json();

    if (!response.ok) return Promise.reject(new Error(json.error.message));

    return json;
  } catch {
    return Promise.reject(
      new Error('Something went wrong. Please try again later.')
    );
  }
};

export const submitMandate = async (
  dealId: number,
  investorId: number,
  subscriptionId: number,
  selectedBankAccountId: string
) => {
  try {
    const preparationResult: PreparationResult = await prepare(subscriptionId);

    const confirmationResult: ConfirmationResult =
      await submitSetupIntentMandate(preparationResult, selectedBankAccountId);

    if (confirmationResult.status === 'succeeded') {
      await sendEmailConfirmation(dealId, investorId, {
        payment_method_id: selectedBankAccountId,
      });

      const mandateId = await getMandateId(
        subscriptionId,
        selectedBankAccountId
      );

      if (!mandateId)
        return Promise.reject(
          new Error('Something went wrong. Please try again later.')
        );

      return mandateId;
    } else {
      return Promise.reject(
        new Error('Something went wrong. Please try again later.')
      );
    }
  } catch (error) {
    return Promise.reject(new Error(error.message));
  }
};

export const submitSetupIntentMandate = (
  preparationResult: PreparationResult,
  paymentMethodId: string
): Promise<ConfirmationResult> => {
  const stripe = getStripeClient();

  return new Promise((resolve, reject) => {
    stripe
      .confirmAcssDebitSetup(preparationResult.clientSecret, {
        payment_method: paymentMethodId,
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
