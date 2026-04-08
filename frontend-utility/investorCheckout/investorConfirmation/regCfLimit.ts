import {centsToString} from 'Utility/formatters/currency';

export type RegCfModalContent = {
  title: string;
  body: string;
};

export const exceedsLegalLimit = (
  investmentLimit: number,
  allocatedAmountPresent: boolean,
  belowMinimum: boolean
): boolean => {
  return investmentLimit < 0 || allocatedAmountPresent || belowMinimum;
};

export const limitModalContent = (
  investmentLimit: number,
  displayName: string,
  allocatedAmountPresent: boolean,
  belowMinimum: boolean
): RegCfModalContent => {
  let body: string;
  const title = exceedsLegalLimit(
    investmentLimit,
    allocatedAmountPresent,
    belowMinimum
  )
    ? 'Investment amount exceeds the legal limit'
    : 'Investment amount will be adjusted to be within the legal limit';

  const partialBody = `Based on the information provided, the Regulation Crowdfunding investment limit for ${displayName} is $${centsToString(
    investmentLimit,
    {removeZeroCents: true}
  )}.`;

  if (investmentLimit < 0) {
    body = `Based on the information provided, the Regulation Crowdfunding investment limit for ${displayName} has been surpassed by $${centsToString(
      -investmentLimit,
      {removeZeroCents: true}
    )}. Please adjust the provided information in order to continue.`;
  } else if (allocatedAmountPresent) {
    body = `${partialBody} Please adjust the provided information in order to continue.`;
  } else {
    body = belowMinimum
      ? `${partialBody} This is below the minimum investment for this offering. Please adjust the provided information in order to continue.`
      : partialBody;
  }

  return {
    title,
    body,
  };
};
