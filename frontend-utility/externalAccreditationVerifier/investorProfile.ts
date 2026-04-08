import type {ExternalAccreditationVerifier} from 'Types/externalAccreditationVerifier/externalVerifier';

export const getFullInvestmentName = (
  externalAccreditationVerifier: ExternalAccreditationVerifier
) => {
  if (externalAccreditationVerifier?.jointInvestorName) {
    return `${externalAccreditationVerifier.investorName} and ${externalAccreditationVerifier.jointInvestorName}`;
  }
  return externalAccreditationVerifier?.investorName;
};

export const getInvestorText = (
  externalAccreditationVerifier: ExternalAccreditationVerifier
) => {
  return externalAccreditationVerifier?.jointInvestorName
    ? 'Investors are "accredited investors"'
    : 'Investor is an "accredited investor"';
};
