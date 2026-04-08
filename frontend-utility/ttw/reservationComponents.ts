import ContactInformation from 'Components/Ttw/Reservation/ContactInformation.svelte';
import ReservationComplete from 'Components/Ttw/Reservation/ReservationComplete.svelte';
import ReservationProfileStep from 'Components/Ttw/Reservation/ReservationProfileStep.svelte';
import AuthenticationFlow from 'Components/InvestorFlow/AuthenticationFlow.svelte';
import ReservationAmount from 'Components/Ttw/Reservation/ReservationAmount.svelte';
import Survey from 'Components/Ttw/Survey/Survey.svelte';
import {ReservationSteps} from 'Utility/ttw/reservationUtility';

export const ReservationComponents = {
  [ReservationSteps.CONTACT_INFORMATION]: ContactInformation,
  [ReservationSteps.AUTHENTICATION_FLOW]: AuthenticationFlow,
  [ReservationSteps.RESERVATION_AMOUNT]: ReservationAmount,
  [ReservationSteps.RESERVATION_PROFILE]: ReservationProfileStep,
  [ReservationSteps.RESERVATION_COMPLETE]: ReservationComplete,
};

export const SurveyComponents = {
  [ReservationSteps.CONTACT_INFORMATION]: ContactInformation,
  [ReservationSteps.AUTHENTICATION_FLOW]: AuthenticationFlow,
  [ReservationSteps.RESERVATION_PROFILE]: ReservationProfileStep,
  [ReservationSteps.SURVEY]: Survey,
  [ReservationSteps.RESERVATION_COMPLETE]: ReservationComplete,
};
