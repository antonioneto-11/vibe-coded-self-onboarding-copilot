export enum PaymentMethodKind {
  ACSS = 'acss',
  ACH = 'ach_transfer_v2',
  CARD = 'mobile_wallet',
  WIRE = 'wire',
  OFFLINE_WIRE = 'wire_new',
  CHEQUE = 'cheque',
  CRYPTOCURRENCY = 'cryptocurrency',
  SEPA = 'sepa',
  BACS = 'bacs',
  OTHER = 'other',
  CRYPTO = 'crypto',
}

export enum PaymentMethodProvider {
  OFFLINE = 'offline',
  STRIPE = 'stripe',
}

export interface PaymentMethod {
  kind: PaymentMethodKind;
  provider: PaymentMethodProvider;
}

export const OfflineWire: PaymentMethod = {
  kind: PaymentMethodKind.OFFLINE_WIRE,
  provider: PaymentMethodProvider.OFFLINE,
};

export const StripeWire: PaymentMethod = {
  kind: PaymentMethodKind.WIRE,
  provider: PaymentMethodProvider.STRIPE,
};

export const Cheque: PaymentMethod = {
  kind: PaymentMethodKind.CHEQUE,
  provider: PaymentMethodProvider.OFFLINE,
};

export const Cryptocurrency: PaymentMethod = {
  kind: PaymentMethodKind.CRYPTOCURRENCY,
  provider: PaymentMethodProvider.OFFLINE,
};
