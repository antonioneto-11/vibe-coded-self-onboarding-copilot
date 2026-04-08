import type {transactionState} from 'Store/InvestorDashboardStore';

const getResumeUrl = (
  transactionId: number,
  transactionState: transactionState
): string => {
  const baseUri = `/ibex/members/${transactionId}`;

  switch (transactionState) {
    case 'started':
    case 'questionnaire':
    case 'signature':
      return `${baseUri}/resume`;
    case 'payment':
    case 'payment_pending':
      return `${baseUri}/payment`;
    case 'document':
      return `${baseUri}/documents`;
    default:
      return `${baseUri}/summary`;
  }
};

export default getResumeUrl;
