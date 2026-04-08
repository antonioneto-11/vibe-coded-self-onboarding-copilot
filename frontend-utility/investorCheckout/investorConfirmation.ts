import {get} from 'svelte/store';
import api from 'Utility/api';

import type {Entity} from 'Store/investorProfile/entityStore';
import {
  ProfileEndpoint,
  entity,
  selectedProfileId,
} from 'Store/ibex/checkouts/profileStore';
import {DealRaiseTypeCodes} from 'Store/ibex/checkouts/investorCheckoutStore';
import {ApiTarget} from 'Types/api';
import {currentUserId} from 'Store/currentUserIdStore';

import {isRequiredRegCFFieldMissing} from 'Utility/checkoutFlow/investorConfirmation/checkRegCFFields';

type Payload = {
  email: string;
  us_accredited_category: string;
  ca_accredited_investor?: string;
  income?: number;
  net_worth?: number;
  reg_cf_prior_offerings_amount?: number;
};

export type InvestmentLimitErrorBody = {
  investment_limit?: number;
  number_of_securities?: number;
  below_minimum?: boolean;
};

export const isInvestmentLimitError = (
  value: unknown
): value is InvestmentLimitErrorBody => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const limitError = value as InvestmentLimitErrorBody;

  return (
    limitError.investment_limit !== undefined ||
    limitError.below_minimum !== undefined
  );
};

export const updateInvestorProfile = async (
  profile: Entity,
  dealType: DealRaiseTypeCodes = null
): Promise<Entity> => {
  const {
    usAccreditedCategory,
    caAccreditedCategory,
    email,
    income,
    netWorth,
    regCFPriorOfferingsAmount,
  } = get(entity);

  let payload: Payload = {
    email: email,
    us_accredited_category: usAccreditedCategory,
    ca_accredited_investor: caAccreditedCategory || null,
  };

  if (dealType === DealRaiseTypeCodes.REG_CF) {
    payload = {
      ...payload,
      income: income,
      net_worth: netWorth,
      reg_cf_prior_offerings_amount: regCFPriorOfferingsAmount || 0,
    };
  }

  const response: Response = await api.patch(
    ApiTarget.V1,
    `${ProfileEndpoint[profile.type]}/${get(selectedProfileId)}`,
    {
      body: JSON.stringify({
        ...payload,
        acting_user_id: get(currentUserId),
      }),
      headers: {'Content-Type': 'application/json'},
    }
  );

  const body = await response.json();

  if (response?.ok) {
    await selectedProfileId.updateProfileId(body.id, 'investor-confirmation');

    return body;
  } else {
    // Check if the response contains investment limit error fields
    // These come directly in the body without a nested 'error' property
    if (isInvestmentLimitError(body)) {
      throw body;
    }
    // If body.error exists, throw the whole body so the component can access error.error
    // This handles validation errors structured as {error: {field: ["message"]}}
    else if (
      body?.error &&
      typeof body.error === 'object' &&
      body.error !== null
    ) {
      throw body;
    }
    // For simple string errors or unknown errors
    else {
      throw new Error(body?.error || 'Unknown error');
    }
  }
};

/** Determines if the continue button should be disabled */
export const isCaCategoryNotSelected = (
  caAccreditedCategory: string,
  caSubcategorySelected: string
) => {
  return (
    (caAccreditedCategory === 'NOT_APPLICABLE' &&
      caSubcategorySelected.length === 0) ||
    !caAccreditedCategory
  );
};

export const disableForCanadianInvestor = (
  isCanadianInvestor: boolean,
  showAcknowledgementCheckbox: boolean,
  isCaAcknowledgementChecked: boolean,
  caCategoryNotSelected: boolean
) => {
  return (
    !isCanadianInvestor ||
    (showAcknowledgementCheckbox && !isCaAcknowledgementChecked) ||
    caCategoryNotSelected
  );
};

export const disableContinueButton = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  selectedType: any,
  isAccreditationSelected: boolean,
  isCanadianDisableContinue = false,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dealType: any,
  hasPriorOfferings: boolean,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  entity: any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  accreditationValidationSchema: any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  regCFValidationSchema: any,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  priorOfferingsSchema: any
) => {
  let disableContinue: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let validationSchema: any;

  if (selectedType.isAccredited) {
    disableContinue = !isAccreditationSelected || isCanadianDisableContinue;
    validationSchema = accreditationValidationSchema();
  } else if (selectedType.isNotAccredited && dealType.isRegCf) {
    disableContinue =
      isRequiredRegCFFieldMissing(hasPriorOfferings, entity) ||
      isCanadianDisableContinue;

    validationSchema = hasPriorOfferings
      ? accreditationValidationSchema({
          ...regCFValidationSchema,
          ...priorOfferingsSchema,
        })
      : accreditationValidationSchema(regCFValidationSchema);
  } else if (selectedType.isNotAccredited && dealType.isRegD506c) {
    disableContinue = true;
  } else {
    disableContinue = isCanadianDisableContinue;
    validationSchema = accreditationValidationSchema();
  }

  return {disableContinue, validationSchema};
};
