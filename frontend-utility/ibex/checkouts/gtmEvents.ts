import {entity} from 'Store/ibex/checkouts/profileStore';
import {investor} from 'Store/ibex/checkouts/investorCheckoutStore';
import type {GTMEventData} from 'Utility/investorFlow/entity';
import {get} from 'svelte/store';

export const dispatchSignedEvent = (): void => {
  const profileData = get(entity);
  const investorData = get(investor);

  const gtmEventDetails: GTMEventData = {
    investor_id: investorData.id,
    first_name: profileData.firstName,
    last_name: profileData.lastName,
    email: profileData.email,
    zip_code: profileData.postalCode,
    phone: profileData.phoneNumber,
    subtotal_amount: investorData.investment_amount,
  };

  document.dispatchEvent(
    new CustomEvent('GTM-EVENT:signed', {
      bubbles: true,
      detail: gtmEventDetails,
    })
  );
};

export const dispatchFundedEvent = (): void => {
  const profileData = get(entity);
  const investorData = get(investor);

  const gtmEventDetails: GTMEventData = !investorData.investor_profile_id
    ? {
        first_name: investorData.name.split(' ', 2)[0],
        last_name: investorData.name.split(' ', 2)[1],
        email: investorData.user.email,
        zip_code: investorData.postalCode,
        phone: investorData.phone_number,
        subtotal_amount: investorData.investment_amount,
      }
    : {
        first_name: profileData.firstName,
        last_name: profileData.lastName,
        email: profileData.email,
        zip_code: profileData.postalCode,
        phone: profileData.phoneNumber,
        subtotal_amount: investorData.investment_amount,
      };

  document.dispatchEvent(
    new CustomEvent('GTM-EVENT:funded', {
      bubbles: true,
      detail: gtmEventDetails,
    })
  );
};
