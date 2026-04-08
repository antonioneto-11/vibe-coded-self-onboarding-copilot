/** Dividend Treasury wire instructions (V1 `DividendWireInstructions` entity shape). */
export type WireInstructions = {
  holderName: string;
  bankName: string;
  bankAddress: string;
  routingNumber: string;
  accountNumber: string;
  beneficiaryName: string | null;
  beneficiaryAddress: string | null;
};
