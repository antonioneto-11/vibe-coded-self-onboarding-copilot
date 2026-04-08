import {SearchEntityStatus} from 'Store/deals/investors/BackgroundChecksStore';
import InfoCircleIcon from 'Components/Common/icons/InfoCircle.svelte';
import CheckCircle from 'Components/Common/icons/CheckCircle.svelte';

export const searchEntityStatusMap = {
  [SearchEntityStatus.DOCUMENT_REVIEW_PENDING]: {
    title: 'Document Review Pending',
    color: 'orange',
    description:
      'One or more entities have provided documents which are ready for review',
  },
  [SearchEntityStatus.DOCUMENT_UPLOAD_PENDING]: {
    title: 'Document Upload Pending',
    color: 'yellow',
    description:
      'Waiting for one or more entities to provide appropriate documents',
  },
  [SearchEntityStatus.PENDING]: {
    title: 'Pending',
    color: 'gray',
    description:
      'Waiting for one or more entities to provide appropriate documents',
  },
  [SearchEntityStatus.CLEARED]: {
    title: 'Cleared',
    color: 'success',
    description: "This investor's background search is approved",
  },
  [SearchEntityStatus.FLAGGED]: {
    title: 'Flagged',
    color: 'red',
    description: 'One or more entities have resulted in an enforcement warning',
  },
};
const PENDING_ACTION_MESSAGE = {
  NonInternational:
    'Seems like there was a mismatch of your [fields] with the records. Please correct the [fields] or upload a document for us to complete verification.',
  International:
    'We were unable to verify your identity with the information provided. To proceed, please take one of the following actions: 1) Upload a clear photo of your government-issued ID for quick verification. International investors must upload their ID along with any required additional documentation. 2) Re-enter your personal information below if you are an investor from the United States and you believe there was a mistake in your previous entry.',
};

const PENDING_ACTION_MESSAGE_UPLOAD_ONLY = {
  NonInternational:
    'Please upload government issued identification that shows your name, address, and date of birth. Alternatively, please upload your passport and a bank statement or utility bill dated within the last 90 days which shows your name and address.',
  International:
    'We were unable to verify your identity with the information provided. To proceed, please upload a clear photo of your government-issued ID for quick verification. International investors must upload their ID along with any required additional documentation.',
};

/** Returns the pending action description; when requiredFieldsString is empty, uses a different message. */
export const getPendingActionDescription = (
  requiredFieldsString: string,
  jurisdiction: keyof typeof PENDING_ACTION_MESSAGE
): string => {
  const trimmed = requiredFieldsString?.trim() ?? '';
  if (trimmed === '') {
    return PENDING_ACTION_MESSAGE_UPLOAD_ONLY[jurisdiction];
  }
  return PENDING_ACTION_MESSAGE[jurisdiction].replace(
    /\[fields\]/g,
    requiredFieldsString
  );
};

export const investorSearchEntityStatusMap = {
  [SearchEntityStatus.DOCUMENT_REVIEW_PENDING]: {
    title: 'Under Review',
    color: 'indigo',
    description:
      'Thank you for submitting your documents! Please note, it takes 1-3 business days to review and verify your eligibility.',
    icon: InfoCircleIcon,
    iconColor: '#444CE7',
  },
  [SearchEntityStatus.DOCUMENT_UPLOAD_PENDING]: {
    title: 'Action Required',
    color: 'orange',
    description: PENDING_ACTION_MESSAGE,
    icon: InfoCircleIcon,
    iconColor: '#b54708',
  },
  [SearchEntityStatus.PENDING]: {
    title: 'Action Required',
    color: 'orange',
    description: PENDING_ACTION_MESSAGE,
    icon: InfoCircleIcon,
    iconColor: '#b54708',
  },
  [SearchEntityStatus.CLEARED]: {
    title: 'Approved',
    color: 'success',
    description: 'This entity has been verified.',
    icon: CheckCircle,
    iconColor: '#027a48',
  },
  // Investor-facing: show same as document_upload_pending so they see "Action Required" and can upload (no "flagged" message).
  [SearchEntityStatus.FLAGGED]: {
    title: 'Action Required',
    color: 'orange',
    description: PENDING_ACTION_MESSAGE,
    icon: InfoCircleIcon,
    iconColor: '#b54708',
  },
};
