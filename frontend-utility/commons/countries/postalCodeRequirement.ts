/**
 * Countries that do not use postal codes (ISO 3166-1 alpha-2 country codes).
 * Keep in sync with backend: application/app/models/address.rb COUNTRIES_WITHOUT_POSTAL_CODES
 */

// Africa: Angola, Botswana, Burkina Faso, Burundi, Cameroon, Central African Republic,
// Comoros, Congo, Djibouti, Equatorial Guinea, Eritrea, Gabon, Gambia, Ghana, Guinea,
// Côte d'Ivoire, Mali, Mauritania, Nauru, Rwanda, Sao Tome and Principe, Seychelles,
// Sierra Leone, South Sudan, Togo
const AFRICA_NO_POSTAL_CODES = Object.freeze([
  'AO', // Angola
  'BW', // Botswana
  'BF', // Burkina Faso
  'BI', // Burundi
  'CM', // Cameroon
  'CF', // Central African Republic
  'KM', // Comoros
  'CG', // Congo
  'DJ', // Djibouti
  'GQ', // Equatorial Guinea
  'ER', // Eritrea
  'GA', // Gabon
  'GM', // Gambia
  'GH', // Ghana
  'GN', // Guinea
  'CI', // Côte d'Ivoire
  'ML', // Mali
  'MR', // Mauritania
  'NR', // Nauru
  'RW', // Rwanda
  'ST', // Sao Tome and Principe
  'SC', // Seychelles
  'SL', // Sierra Leone
  'SS', // South Sudan
  'TG', // Togo
]);

// Caribbean & Central America: Antigua and Barbuda, Aruba, The Bahamas, Belize, Bonaire,
// Sint Eustatius and Saba, Cook Islands, Curaçao, Dominica, Grenada
const CARIBBEAN_CENTRAL_AMERICA_NO_POSTAL_CODES = Object.freeze([
  'AG', // Antigua and Barbuda
  'AW', // Aruba
  'BS', // The Bahamas
  'BZ', // Belize
  'BQ', // Bonaire, Sint Eustatius and Saba
  'CW', // Curaçao
  'DM', // Dominica
  'GD', // Grenada
  'CK', // Cook Islands
]);

// Asia: Hong Kong, Macau
const ASIA_NO_POSTAL_CODES = Object.freeze([
  'HK', // Hong Kong
  'MO', // Macau
]);

// Oceania: Fiji, Nauru (already in Africa list), Niue, Solomon Islands, Tokelau, Tonga, Tuvalu
const OCEANIA_NO_POSTAL_CODES = Object.freeze([
  'FJ', // Fiji
  'NU', // Niue
  'SB', // Solomon Islands
  'TK', // Tokelau
  'TO', // Tonga
  'TV', // Tuvalu
  // Note: NR (Nauru) is already in AFRICA_NO_POSTAL_CODES
]);

/**
 * Combined list of all country codes that do not use postal codes
 */
export const COUNTRIES_WITHOUT_POSTAL_CODES = Object.freeze([
  ...AFRICA_NO_POSTAL_CODES,
  ...CARIBBEAN_CENTRAL_AMERICA_NO_POSTAL_CODES,
  ...ASIA_NO_POSTAL_CODES,
  ...OCEANIA_NO_POSTAL_CODES,
]);

/**
 * Checks if a country requires postal codes
 * @param countryCode - ISO 3166-1 alpha-2 country code (2-letter code)
 * @returns true if the country requires postal codes, false otherwise
 * @example
 * countryRequiresPostalCode('US') // returns true
 * countryRequiresPostalCode('AO') // returns false (Angola doesn't use postal codes)
 */
export const countryRequiresPostalCode = (countryCode: string): boolean => {
  if (!countryCode || typeof countryCode !== 'string') {
    // Default to requiring postal code if country code is invalid
    return true;
  }

  const normalizedCode = countryCode.toUpperCase().trim();
  return !COUNTRIES_WITHOUT_POSTAL_CODES.includes(normalizedCode);
};
