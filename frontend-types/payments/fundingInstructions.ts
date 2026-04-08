export type WireInstructions = {
  accountNumber: string | '';
  abaRouting: string | '';
  bankName: string | '';
  bankAddress: string | '';
  beneficiaryAddress: string | '';
  beneficiaryName: string | '';
  swiftCode: string | '';
};

export type ChequeInstructions = {
  accountNumber: string | '';
  mailingAddress: string | '';
};

export type CryptocurrencyInstructions = {
  instructions: string | '';
};
