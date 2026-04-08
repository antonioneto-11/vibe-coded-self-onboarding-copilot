/* Strongly typed values for Canadian accredited investor options, individual, trust, and corporation. */
export type CaAccreditedOptionValue =
  | CaIndividualOptionValue
  | CaTrustOptionValue
  | CaCorporationOptionValue;

export type CaIndividualOptionValue =
  | 'j'
  | 'k_individual'
  | 'k_spouse'
  | 'l'
  | 'j_1'
  | 'v'
  | 'e'
  | 'q'
  | 'e_1'
  | 'd'
  | 'x';

type CaTrustOptionValue = 'w' | 'p';

type CaCorporationOptionValue =
  | 't'
  | 'm'
  | 'n'
  | 'v'
  | 'd'
  | 'q'
  | 'o'
  | 'r'
  | 'x'
  | 'u'
  | 'a'
  | 'b'
  | 'c'
  | 's'
  | 'f'
  | 'g'
  | 'h'
  | 'i';
