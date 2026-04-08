export enum COUNTRY_BLOCK_REASON {
  /** OCI does not support this country, you should redirect to legacy. */
  UNSUPPORTED = 'UNSUPPORTED',
  /** None deal support this country. */
  PROHIBITED = 'PROHIBITED',
  /** Investors that are blocked purely due to the deal kind. */
  REGULATION = 'REGULATION',
  /** Investors that are blocked due to either deal settings or feature flags. */
  DEAL_SETTING = 'DEAL_SETTING',
  /** By default non accredited investors are not allowed, however, if the deal has this setting enabled, we allow them. */
  UK_NON_ACCREDITED_INVESTORS = 'UK_NON_ACCREDITED_INVESTORS',
}

const genericMessage =
  'Investors in this region are not eligible to invest in this offering.';
export const COUNTRY_BLOCK_REASON_MESSAGE = {
  [COUNTRY_BLOCK_REASON.UNSUPPORTED]:
    'Country not supported for this investment.',
  [COUNTRY_BLOCK_REASON.PROHIBITED]:
    'The address provided cannot make an investment.',
  [COUNTRY_BLOCK_REASON.REGULATION]: genericMessage,
  [COUNTRY_BLOCK_REASON.DEAL_SETTING]: genericMessage,
  [COUNTRY_BLOCK_REASON.UK_NON_ACCREDITED_INVESTORS]:
    'Only accredited investors in this region are eligible to invest in this offering.',
};

export type CountryBlockReason = {
  blocked: boolean;
  reason?: {
    code: COUNTRY_BLOCK_REASON;
    userMessage: string;
  };
};

export type CountryValidation = {
  /**
   * A function that validates the country.
   */
  validate: Function;

  /**
   * The code that provides the reason for blocking the country.
   */
  reasonCode: COUNTRY_BLOCK_REASON;

  /**
   * An optional property. If it's an empty string, no message is displayed to the user.
   */
  userMessage?: string;
};
