import {writable, get} from 'svelte/store';
import {ApiTarget} from 'Types/api';
import api from 'Utility/api';
import type {AddressPayload} from 'Types/investorProfile/addressPayload';
import type {BasicEntityResponse} from 'Utility/investorCheckout/profileTypes';
import type {EntityResponse} from 'Utility/investorCheckout/profileTypes';

export type HolderInfo = {
  type: string;
  fullName?: string;
  email?: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  tin?: string;
  addressLine?: string;
  country?: string;
};

export const profileBadges = {
  individual: 'dark-blue',
  joint: 'dark-orange',
  corporation: 'grey',
  trust: 'dark-blue',
};

export const profileDetail = writable<EntityResponse>();
export const entityHolders = writable<HolderInfo[]>([]);

export const formattedAddress = (address: AddressPayload) => {
  if (!address) return '';
  return [
    address.street_address,
    address.region,
    address.city,
    address.postal_code,
  ]
    .filter(Boolean)
    .join(', ');
};

export const setBeneficialHolders = (
  signingOfficer: BasicEntityResponse,
  beneficialOwners: BasicEntityResponse[]
): void => {
  entityHolders.update(holders => {
    return [...holders, buildHolderData(signingOfficer, 'Signing Officer')];
  });

  beneficialOwners.forEach(trustee => {
    if (trustee.first_name && trustee.last_name) {
      entityHolders.update(holders => {
        return [...holders, buildHolderData(trustee, 'Beneficial Owner')];
      });
    }
  });
};

export const setTrustHolders = (trustees: BasicEntityResponse[]): void => {
  trustees.forEach((trustee, index) => {
    let entityHolder: HolderInfo = null;

    if (index === 0) {
      entityHolder = buildHolderData(trustee, 'Signing Trustee', true);
    } else if (trustee.first_name && trustee.last_name) {
      entityHolder = buildHolderData(trustee, 'Trustee');
    }

    if (entityHolder) {
      entityHolders.update(holders => {
        return [...holders, entityHolder];
      });
    }
  });
};

export const buildHolderData = (
  entityHolder: BasicEntityResponse,
  readableType: string,
  includeEmail = false
) => {
  const address = entityHolder.address;

  const addressLine = address
    ? [
        address.street_address,
        address.region,
        address.city,
        address.postal_code,
      ]
        .filter(Boolean)
        .join(', ')
    : '';

  return {
    type: readableType,
    fullName: `${entityHolder.first_name} ${entityHolder.last_name}`,
    email: includeEmail ? get(profileDetail).email : null,
    phoneNumber: entityHolder.phone_number,
    dateOfBirth: entityHolder.date_of_birth,
    tin: entityHolder.taxpayer_id,
    addressLine,
    country: address?.country,
  };
};

export const getInvestorDetails = async (
  dealId: string | number,
  investorId: string | number
): Promise<void> => {
  try {
    const response = await api.get(
      ApiTarget.V1,
      `deals/${dealId}/investors/${investorId}`
    );

    const body = await response.json();

    if (response.ok) {
      profileDetail.set(body?.investor_profile?.profile);
    } else {
      throw new Error(body?.error);
    }
  } catch (error) {
    throw new Error(error.message);
  }
};
