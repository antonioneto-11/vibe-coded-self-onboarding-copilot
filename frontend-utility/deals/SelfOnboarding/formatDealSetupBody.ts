import {dealSetupStore, hubspotIdStore} from 'Store/deals/setupStore';
import {get} from 'svelte/store';

export const formatDealSetupBody = () => {
  const dealSetup = get(dealSetupStore);
  const body = new FormData();

  body.append('deal_setup[company_id]', dealSetup.company_id);
  body.append('deal_setup[title]', dealSetup.title);
  body.append('deal_setup[state]', dealSetup.state);
  body.append(
    'deal_setup[is_offering_type_known]',
    String(dealSetup.isOfferingTypeKnown)
  );
  for (const jurisdiction of dealSetup.additionalJurisdictions) {
    body.append('deal_setup[additional_jurisdictions][]', jurisdiction);
  }
  body.append(
    'deal_setup[addresses_attributes][0][street]',
    dealSetup.addressLine1
  );
  body.append('deal_setup[addresses_attributes][0][city]', dealSetup.city);
  body.append(
    'deal_setup[addresses_attributes][0][state_abbreviate]',
    dealSetup.regionCode
  );
  body.append(
    'deal_setup[addresses_attributes][0][country_abbreviate]',
    dealSetup.countryCode
  );
  body.append(
    'deal_setup[addresses_attributes][0][postal_code]',
    dealSetup.postalCode
  );
  body.append(
    'deal_setup[addresses_attributes][0][kind]',
    'issuer_registered_business_address'
  );
  if (dealSetup?.offeringTypeId?.length > 0)
    body.append('deal_setup[offering_type]', dealSetup.offeringTypeId);
  if (dealSetup?.raiseKind?.length > 0)
    body.append('deal_setup[raise_kind]', dealSetup.raiseKind);
  if (dealSetup?.raiseConstituents?.length > 0)
    body.append('deal_setup[raise_constituents]', dealSetup.raiseConstituents);
  if (dealSetup?.raiseThreshold?.length > 0)
    body.append('deal_setup[raise_threshold]', dealSetup.raiseThreshold);

  if (get(hubspotIdStore))
    body.append('deal_setup[hubspot_id]', get(hubspotIdStore));

  if (dealSetup.industries?.length > 0) {
    dealSetup.industries.forEach((industry, index) => {
      body.append(
        `deal_setup[industries_attributes][${index}][code]`,
        industry
      );
      body.append(
        `deal_setup[industries_attributes][${index}][is_primary]`,
        index === 0 ? 'true' : 'false'
      );
    });
  }

  return body;
};
