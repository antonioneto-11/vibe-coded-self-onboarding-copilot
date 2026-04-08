import type {BaseEntity} from 'Store/investorProfile/entityStore';
import type {GTMEventData, TtwReservation} from 'Types/Ttw/TtwTypes';

const dispatchGtmEvent = (event: string, gtmEventDetails: GTMEventData) => {
  document.dispatchEvent(
    new CustomEvent(`GTM-EVENT:${event}`, {
      bubbles: true,
      detail: gtmEventDetails,
    })
  );
};

export const dispatchTtwTraffic = (campaignId: string): void => {
  dispatchGtmEvent('ttw', {campaignId});
};

export const dispatchReservationStartEvent = (
  reservation: TtwReservation
): void => {
  const gtmEventDetails: GTMEventData = {
    email: reservation.email,
    phone: reservation.phone,
  };

  dispatchGtmEvent('onReservationStart', gtmEventDetails);
};

export const dispatchReservationAmountSetEvent = (
  reservation: TtwReservation
): void => {
  const gtmEventDetails: GTMEventData = {
    email: reservation.email,
    phone: reservation.phone,
    amount: reservation.reservationAmount,
  };

  dispatchGtmEvent('onReservationAmountSet', gtmEventDetails);
};

export const dispatchReservationCompleteEvent = (
  reservation: TtwReservation,
  profile: BaseEntity
): void => {
  const gtmEventDetails: GTMEventData = {
    email: reservation.email,
    amount: reservation.reservationAmount,
    phone: profile.phoneNumber,
    first_name: profile.firstName,
    last_name: profile.lastName,
    city: profile.city,
    state: profile.region,
    zip_code: profile.postalCode,
  };

  dispatchGtmEvent('onReservationComplete', gtmEventDetails);
};
