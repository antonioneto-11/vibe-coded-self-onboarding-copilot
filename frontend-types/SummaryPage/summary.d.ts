export interface Summary {
  dealId: number;
  investorId: number;
  logo?: string | null;
  companyId: number;
  companyName: string | null;
  companyPrimaryColor?: string | null;
  dealName: string | null;
  beneficiary: string | null;
  raiseType: string | null;
  dateCompleted?: string | null;
  securityType: string | null;
  quantity: string | null;
  price: string | null;
  credited: string | null;
  fees: string | null;
  total: string | null;
  currency: string | null;
  isShareholder: boolean;
  reinvestmentDetails?: ReinvestmentDetails;
  dropdownOptions: DropDownOptions;
}

interface DropDownOptions {
  displayRequestRefundOption: boolean;
  displayDeleteInvestmentOption: boolean;
}

interface ReinvestmentDetails {
  anotherOpenedInvestment: boolean;
  fundingCompleted: boolean;
  reinvestmentPossible: boolean;
}
