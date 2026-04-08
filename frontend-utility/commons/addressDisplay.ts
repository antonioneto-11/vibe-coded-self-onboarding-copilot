import type {AddressPayload} from 'Types/investorProfile/addressPayload';
import type {BaseEntity} from 'Store/investorProfile/entityStore';

/**
 * Returns true if the entity has enough address data to display (at least line 1 and city).
 * Does not require regionCode or postalCode, so countries without postal codes still count.
 */
export const hasAddressForDisplay = (
  entity: BaseEntity | null | undefined
): boolean => !!(entity?.addressLine1 && entity?.city);

export type AddressTwoLine = {line1: string; line2: string};

/**
 * Address shape for display from a BaseEntity (uses country/region labels when present).
 * Use with formatAddressTwoLine.
 */
export const entityAddressForDisplay = (
  entity: BaseEntity | null | undefined
): AddressPayload | undefined => {
  if (!entity) return undefined;
  return {
    street_address: entity.addressLine1,
    unit2: entity.addressLine2,
    city: entity.city,
    country: entity.country || entity.countryCode,
    region: entity.region || entity.regionCode,
    postal_code: entity.postalCode,
  };
};

/**
 * Formats Address as two lines: line1 (street_address + unit2), line2 (city/region/postal_code, country).
 */
export const formatAddressTwoLine = (
  address: AddressPayload | null | undefined
): AddressTwoLine => {
  if (!address) return {line1: '', line2: ''};
  const line1 = [address.street_address, address.unit2]
    .filter(Boolean)
    .join(', ');
  const line2Address = [address.city, address.region, address.postal_code]
    .filter(Boolean)
    .join(' ');
  const line2Country = address.country ?? '';
  const line2 = [line2Address, line2Country].filter(Boolean).join(', ');
  return {line1, line2};
};
