import type {DealRaiseTypeCodes} from 'Store/ibex/checkouts/investorCheckoutStore';

export type DealKind =
  (typeof DealRaiseTypeCodes)[keyof typeof DealRaiseTypeCodes];

type KindLabel = {
  [key in DealKind]: string;
};

export const kindLabel: KindLabel = {
  reg_cf: 'Reg CF',
  reg_a: 'Reg A',
  reg_s: 'Reg S',
  warrants: 'Warrant',
  offering_memorandum: 'Offering Memorandum',
  reg_d_506_c: 'Reg D 506(c)',
  reg_d_506_b: 'Reg D 506(b)',
  other_or_unknown: 'Other or unknown',
  dm_plus: 'Dm Plus',
  dm_basic: 'Dm Basic',
  mini_deal: 'Mini Deal',
};
