import type {BadgeProps as BadgePrimitiveProps} from 'Catalyst/components/Badge';
import type {Investor} from 'Utility/investorFlow/entity';
import {newDocumentsRequested} from 'Store/ibex/checkouts/investorCheckoutStore';

type BadgePrimitiveExcludedProps = 'label' | 'semantic';

type StatusBadgeProps = Pick<BadgePrimitiveProps, BadgePrimitiveExcludedProps>;

const getPendingReviewStatusProps = (): StatusBadgeProps => {
  return {
    label: 'Pending review',
    semantic: 'neutral',
  };
};

const getActionRequiredStatusProps = (): StatusBadgeProps => {
  return {
    label: 'Action required',
    semantic: 'warning',
  };
};

const getReviewPendingPaymentStatusProps = (): StatusBadgeProps => {
  return {
    label: 'Review pending payment',
    semantic: 'neutral',
  };
};

const getSkippedStatusProps = (): StatusBadgeProps => {
  return {
    label: 'Skipped',
    semantic: 'error',
  };
};

export const getStatusBadgeProps = (
  investor: Investor,
  isSkipped: boolean
): StatusBadgeProps => {
  if (!investor) {
    console.warn(
      'Unable to render the section status because no investor was set.'
    );

    return {
      label: '',
      semantic: 'brand',
    };
  }

  // Case 1: No verification request exists
  if (!investor.verification_506c_request) {
    if (investor.is_funded || isSkipped) {
      return getSkippedStatusProps();
    }
    return getActionRequiredStatusProps();
  }

  // Case 2: Investor is not funded
  if (!investor.is_funded) {
    return getReviewPendingPaymentStatusProps();
  }

  // Case 3: New documents were requested and investor has not re-requested the external verifier review
  if (newDocumentsRequested(investor)) {
    return getActionRequiredStatusProps();
  }

  // Default case for funded investors with verification request, and no re-requested *external* review in case new documents were requested
  return getPendingReviewStatusProps();
};
