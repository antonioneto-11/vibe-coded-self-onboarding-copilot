import {isValidPhoneNumber} from 'libphonenumber-js/max';
import * as yup from 'yup';
import api from 'Utility/api';
import type {RequestOptions} from 'Types/api';
import {ApiTarget} from 'Types/api';
import {get} from 'svelte/store';
import {
  campaignId,
  reservation,
  reservationId,
  reservationUuid,
  reservationSteps,
  reservationKind,
  isSurvey,
} from 'Store/ttwStore';
import {alertStore} from 'Store/LocalAlertStore';
import {accessLink} from 'Store/InvestorFlowStore';
import type {
  CustomFormResponse,
  TtwReservation,
  RequiredFields,
} from 'Types/Ttw/TtwTypes';
import {camelizeKeys, snakeCaseKeys} from 'Utility/commons/transformKeys';
import type {EntityType} from 'Store/investorProfile/entityStore';
import {buildPayload} from 'Store/investorProfile/entityStore';
import {entity} from 'Store/ibex/checkouts/profileStore';
import {
  dispatchReservationAmountSetEvent,
  dispatchReservationCompleteEvent,
  dispatchReservationStartEvent,
} from 'Utility/ttw/gtmEvents';
import {prefillWithNameAndPhone} from 'Utility/checkoutFlow/contactInformation/prefillProfiles';
import {validateEmail} from 'Utility/validation';

export enum ReservationStates {
  CONTACT = 0,
  RESERVATION_AMOUNT = 1,
  COMPLETE = 2,
}

export enum ReservationSteps {
  CONTACT_INFORMATION = 'contact-information',
  AUTHENTICATION_FLOW = 'authentication-flow',
  RESERVATION_AMOUNT = 'reservation-amount',
  RESERVATION_PROFILE = 'reservation-profile',
  SURVEY = 'survey',
  RESERVATION_COMPLETE = 'reservation-complete',
}

export const contactInformation = {
  'contact-information': {
    title: 'Contact Information',
    isCompleted: false,
  },
};

export const amountAndContactInformation = {
  'reservation-amount': {
    title: 'Reservation amount',
    isCompleted: true,
  },
  ...contactInformation,
};

const nameValidationSchema = yup.string();
const phoneValidationSchema = yup
  .string()
  .test('phone', 'Invalid phone number', value => {
    return isValidPhoneNumber(value) || !value;
  });

export const requiredPhoneValidationSchema = phoneValidationSchema.required(
  'Phone number is required'
);
export const requiredNameValidationSchema =
  nameValidationSchema.required('Name is required');

export const validationSchema = yup.object({
  email: yup
    .string()
    .test('email', 'Please provide a valid email', email =>
      validateEmail(email)
    ),
  name: nameValidationSchema,
  phone: phoneValidationSchema,
});

export const createReservation = async (
  formData: FormData,
  recaptchaToken: string,
  recaptchaInvisible: boolean
): Promise<void> => {
  try {
    const url = '/ttw/reservations/';
    const options: RequestOptions = {
      anonymous: true,
    };
    const payload = {
      ...formData,
      campaign_id: get(campaignId),
    };
    const headers = {
      'G-Recaptcha-Response': recaptchaToken,
      'G-Recaptcha-Invisible': recaptchaInvisible.toString(),
      'Content-Type': 'application/json',
    };
    const response = await api.post(
      ApiTarget.V1,
      url,
      {
        body: JSON.stringify(payload),
        headers,
      },
      options
    );

    const {uuid, kind} = await response.json();

    if (uuid) {
      reservationUuid.set(uuid);
      reservation.set(camelizeKeys(formData) as TtwReservation);
      reservationKind.set(kind);
      await setReservation();
    } else {
      alertStore.setAlert({
        type: 'danger',
        message: 'Failed to create reservation',
      });
    }
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Failed to create reservation: ${error?.message}`,
    });
  }
};

export const setReservation = async (): Promise<void> => {
  try {
    const url = `/ttw/campaign/${get(campaignId)}/reservation/${get(
      reservationUuid
    )}`;

    const response = await api.getJson<{
      token: string;
      reservation_id: string;
      complete: boolean;
    }>(ApiTarget.V1, url, null, {
      anonymous: true,
    });

    if (response?.reservation_id) {
      const tokenUrl = response?.token ? new URL(response.token) : undefined;
      try {
        accessLink.set(tokenUrl);
      } catch (error) {
        alertStore.setAlert({
          type: 'danger',
          message: `Failed to retrieve access link: ${error?.message}`,
        });
      }
      reservationId.set(response?.reservation_id);
      dispatchReservationStartEvent(get(reservation));
      reservationSteps.set(ReservationSteps.AUTHENTICATION_FLOW);
    } else {
      reservationSteps.set(ReservationSteps.CONTACT_INFORMATION);
    }
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Failed to get reservation user id: ${error?.message}`,
    });
  }
};

export const getReservation = async (): Promise<void> => {
  try {
    const url = `/ttw/reservations/${get(reservationId)}`;
    const response = await api.getJson<TtwReservation>(ApiTarget.V1, url);

    if (response) {
      const reservationResponse = camelizeKeys(response);
      const reservationAmount = reservationResponse?.reservationAmount;

      reservation.set({
        ...reservationResponse,
        reservationAmount: reservationAmount
          ? reservationAmount.toString()
          : '',
      });
    }
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Something went wrong: ${error?.message}`,
    });
  }
};

export const updateReservation = async (
  params: TtwReservation,
  requestType: string
): Promise<void> => {
  try {
    const url = `/ttw/reservations/${get(reservationId)}`;
    const body = {
      ...snakeCaseKeys({...params, custom_form_response: undefined}),
      custom_form_response: params.customFormResponse,
    };

    const response = await api.patchJson<TtwReservation>(
      ApiTarget.V1,
      url,
      body
    );

    if (response) {
      reservation.set({
        ...get(reservation),
        ...response,
        ...params,
      });

      if (requestType === 'reservation-amount') {
        dispatchReservationAmountSetEvent(get(reservation));
      } else {
        dispatchReservationCompleteEvent(get(reservation), get(entity));
      }
    }
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Failed to update reservation: ${error?.message}`,
    });
  }
};

export const createInvestorProfile = async (): Promise<void> => {
  try {
    const url = 'investor_profiles/individuals';

    const payload = buildPayload(get(entity));
    const response = await api.postJson<TtwReservation>(
      ApiTarget.V1,
      url,
      payload
    );

    if (response) {
      reservation.set({
        ...get(reservation),
        investorProfileId: response.id,
        country: payload.country,
      });
    }
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: `Profile could not be created: ${error?.message}`,
    });
  }
};

export const completeReservation = async (
  customFormResponse: CustomFormResponse | null = null
): Promise<boolean> => {
  try {
    if (customFormResponse === null) {
      await createInvestorProfile();
    }

    const reservationProfileId = get(reservation).investorProfileId;

    if (reservationProfileId) {
      const params = {
        investorProfileId: reservationProfileId,
        state: ReservationStates.COMPLETE,
        name: `${get(entity).firstName} ${get(entity).lastName}`,
        country: get(reservation).country,
        completeAt: new Date().toISOString(),
        customFormResponse: customFormResponse || {},
      };
      await updateReservation(params, 'complete');
      return true;
    } else {
      return false;
    }
  } catch (error) {
    alertStore.setAlert({
      type: 'danger',
      message: error,
    });

    return false;
  }
};

export const setInitialProfileData = (profileType: EntityType) => {
  const nameAndPhone = prefillWithNameAndPhone(reservation);

  entity.update(currentEntity => {
    return {
      ...currentEntity,
      email: get(reservation).email,
      type: profileType,
      ...nameAndPhone,
    };
  });
};

export const reservationAmountSchema = yup.object({
  reservationAmount: yup
    .string()
    .required('You must enter a reservation amount to continue')
    .test(
      'reservationAmount',
      'Reservation amount cannot be empty nor exceed $2,000,000',
      (value: string) => {
        if (!value) return true;
        const numberValue = parseFloat(value);
        return numberValue > 0 && numberValue <= 2000000;
      }
    ),
});

export const reservationNextStep = async (): Promise<void> => {
  await getReservation();
  if (get(reservation))
    if (get(isSurvey)) {
      reservationSteps.set(ReservationSteps.RESERVATION_PROFILE);
    } else {
      reservationSteps.set(
        get(reservation).reservationAmount
          ? ReservationSteps.RESERVATION_PROFILE
          : ReservationSteps.RESERVATION_AMOUNT
      );
    }
};

export const getRedirectionData = async (): Promise<{redirectLink: string}> => {
  const url = `/ttw/campaigns/${get(campaignId)}/redirect_link`;
  const options: RequestOptions = {
    anonymous: true,
  };
  const response = camelizeKeys(
    await api.getJson<{redirectLink: string}>(ApiTarget.V1, url, null, options)
  );

  return response;
};

export const getRequiredFields = async (): Promise<RequiredFields> => {
  const url = `/ttw/campaigns/${get(campaignId)}/required_fields`;
  const options: RequestOptions = {
    anonymous: true,
  };
  const response = camelizeKeys(
    await api.getJson<RequiredFields>(ApiTarget.V1, url, null, options)
  );

  return response;
};
