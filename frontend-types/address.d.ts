export interface Address {
  id?: string;
  country_abbreviate: string;
  street: string;
  address_line_2?: string;
  city: string;
  state_abbreviate?: string;
  postal_code: string;
  kind?: string;
}
