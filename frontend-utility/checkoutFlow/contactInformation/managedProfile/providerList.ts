import {get} from 'svelte/store';
import {entity} from 'Store/ibex/checkouts/profileStore';
import type {BaseEntity} from 'Store/investorProfile/entityStore';

/**
 * Default information for the IRA Club provider.
 * It must not be changed unless there is a product solicitation.
 * @type {BaseEntity} uses the BaseEntity type from the entityStore
 */
const IraClubProvider: BaseEntity = Object.freeze({
  emailAlternate: 'xmartinez@iraclub.org',
  firstName: 'IRA Club, Administrator and Custodian, Meridian Bank',
  lastName: '',
  tin: '20-5332361',
  country: 'US',
  countryCode: 'US',
  addressLine1: 'PO Box A3535',
  addressLine2: '',
  city: 'Chicago',
  region: 'IL',
  regionCode: 'IL',
  postalCode: '60690',
  confirmation: false,
});

/**
 * Default information for other providers.
 * @type {BaseEntity} uses the BaseEntity type from the entityStore
 */
const EmptyProvider: BaseEntity = Object.freeze({
  emailAlternate: '',
  firstName: '',
  lastName: '',
  tin: '',
  country: '',
  countryCode: '',
  addressLine1: '',
  addressLine2: '',
  city: '',
  region: '',
  regionCode: '',
  postalCode: '',
  confirmation: false,
});

export enum Provider {
  IRA_CLUB = 'IRA_CLUB',
  OTHER = 'OTHER',
}

export const providerLabel = Object.freeze({
  [Provider.IRA_CLUB]: 'IRA Club, Administrator and Custodian, Meridian Bank',
  [Provider.OTHER]: 'Other',
});

export const providerData = Object.freeze({
  [Provider.IRA_CLUB]: IraClubProvider,
  [Provider.OTHER]: EmptyProvider,
});

/**
 * Computes existing provider in case the entity store is populated.
 * Providers other than the ones we acknowledge will specified as OTHER.
 * @returns {Provider} Provider.
 */
export const findExistingProvider = (): Provider => {
  const {firstName} = get(entity);

  if (!firstName) return null;

  let existingProvider = Provider.OTHER;

  const provider = Object.keys(providerLabel).find(
    provider => providerLabel[provider] === firstName
  );

  if (provider) existingProvider = Provider[provider];

  return existingProvider;
};
