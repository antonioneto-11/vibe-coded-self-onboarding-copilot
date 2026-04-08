/// <reference types="google.maps" preserve="true" />
// odd workaround to get types for google maps working nicely with svelte-check https://stackoverflow.com/a/54581130
import {getRegions} from 'Utility/CountryRegion';
import type {Region} from 'Utility/CountryRegion';

export const extractAddressFieldValue = (
  place: google.maps.places.PlaceResult,
  field: string
) => {
  return (
    place.address_components.find(p => p.types[0] === field) || {long_name: ''}
  );
};

export interface ExtractedAddress {
  addressLine1: string;
  addressLine2?: string;
  city: string;
  postalCode: string;
  countryCode: string;
  regionCode: string;
  country?: string;
  region?: string;
}

export const extractAddress = async (
  place: google.maps.places.PlaceResult
): Promise<ExtractedAddress> => {
  // place.address_components provides address details in a list of separate objects
  // Full list here https://developers.google.com/maps/documentation/javascript/geocoding#GeocodingAddressTypes
  const streetNumber: string = extractAddressFieldValue(
    place,
    'street_number'
  )?.long_name;
  const route: string = extractAddressFieldValue(place, 'route')?.long_name;
  const locality: string = extractAddressFieldValue(
    place,
    'locality'
  )?.long_name;
  const postal_town: string = extractAddressFieldValue(
    place,
    'postal_town'
  )?.long_name;
  const administrative_area_level_2: string = extractAddressFieldValue(
    place,
    'administrative_area_level_2'
  )?.long_name;
  const city: string = locality || postal_town || administrative_area_level_2;
  const postalCode: string = extractAddressFieldValue(
    place,
    'postal_code'
  )?.long_name;

  const countryObject = extractAddressFieldValue(place, 'country');
  const countryCode: string = (
    countryObject as google.maps.GeocoderAddressComponent
  )?.short_name;
  const country: string = countryObject?.long_name;

  const regionObject = extractAddressFieldValue(
    place,
    'administrative_area_level_1'
  );

  let regionCode = '';
  let region = '';
  const regionList: Region[] = await getRegions(countryCode);

  const foundByCode = regionList.find(
    item =>
      item.code ===
      (regionObject as google.maps.GeocoderAddressComponent)?.short_name
  );

  const foundByRegion = !foundByCode
    ? regionList.find(
        item =>
          item.region ===
          (regionObject as google.maps.GeocoderAddressComponent)?.short_name
      )
    : undefined;

  if (foundByCode) {
    regionCode =
      (regionObject as google.maps.GeocoderAddressComponent)?.short_name || '';
    region =
      (regionObject as google.maps.GeocoderAddressComponent)?.long_name || '';
  } else if (foundByRegion) {
    regionCode = foundByRegion.code || '';
    region = foundByRegion.region || '';
  }

  let addressLine1 = '';
  if (streetNumber) {
    addressLine1 += streetNumber + ' ';
  }
  if (route) {
    addressLine1 += route;
  }

  const address = {
    addressLine1,
    city,
    postalCode,
    countryCode,
    regionCode,
    country,
    region,
  };

  return address;
};
