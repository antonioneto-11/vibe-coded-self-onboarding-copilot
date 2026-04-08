import {derived, get} from 'svelte/store';
import {
  investor,
  isExternalVerifier,
} from 'Store/ibex/checkouts/investorCheckoutStore';
import type {BadgeProps as BadgePrimitiveProps} from 'Catalyst/components/Badge';
import {isSkipped} from './isSkipped';
import {getStatusBadgeProps} from './badgeStatus';

type BadgePrimitiveExcludedProps = 'label' | 'semantic';

type StatusBadgeProps = Pick<BadgePrimitiveProps, BadgePrimitiveExcludedProps>;

export enum StatusBadgeLabel {
  PENDING_REVIEW = 'Pending review',
  ACTION_REQUIRED = 'Action required',
  REVIEW_PENDING_PAYMENT = 'Review pending payment',
  SKIPPED = 'Skipped',
}

export const sectionStatus = derived(
  [investor, isSkipped],
  ([investor, isSkipped]): StatusBadgeProps => {
    return getStatusBadgeProps(investor, isSkipped);
  }
);

export const getStatusNote = (status: StatusBadgeLabel) => {
  const verificationMethod =
    get(investor).verification_506c_request?.verification_method;

  switch (status) {
    case StatusBadgeLabel.PENDING_REVIEW:
      return isExternalVerifier(verificationMethod)
        ? 'The verification form has been sent to the following email address.'
        : 'Your documents have been submitted and are being reviewed by the verifier.';

    case StatusBadgeLabel.REVIEW_PENDING_PAYMENT:
    case StatusBadgeLabel.ACTION_REQUIRED:
      return isExternalVerifier(verificationMethod)
        ? 'The verification form will be sent to the following email address once you make payment for your investment.'
        : 'Your documents will be sent to the verifier as soon as you complete the payment.';

    case StatusBadgeLabel.SKIPPED:
      return "Accreditation verification is an essential part of the investment process. Your investment won't be complete until you upload documents for accreditation verification.";
  }
};

export const sectionNoticeSemantic = {
  [StatusBadgeLabel.PENDING_REVIEW]: 'info',
  [StatusBadgeLabel.REVIEW_PENDING_PAYMENT]: 'info',
  [StatusBadgeLabel.SKIPPED]: 'error',
  [StatusBadgeLabel.ACTION_REQUIRED]: 'error',
};
