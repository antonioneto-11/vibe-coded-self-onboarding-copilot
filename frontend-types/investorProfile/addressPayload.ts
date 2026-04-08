/**
 * Address shape used in investor profile payloads and API (snake_case).
 * Extracted from profileTypes to avoid circular dependency with entityStore.
 */
export type AddressPayload = {
  street_address?: string;
  unit2?: string;
  city?: string;
  country?: string;
  region?: string;
  postal_code?: string;
};
