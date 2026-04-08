export interface ExternalAccreditationVerifier {
  id: number;
  email: string;
  verificationToken: string;
  credentialNumber: string;
  credentialType: string;
  country: string;
  region: string;
  firstName: string;
  lastName: string;
  investorName: string;
  jointInvestorName: string | undefined;
  expired: boolean;
  requestSubmitted: boolean;
  accredited: boolean;
}
