import {get} from 'svelte/store';
import {
  deal,
  dealFlags,
  investor,
} from 'Store/ibex/checkouts/investorCheckoutStore';
import {
  defaultSectionState,
  freeSharesSectionState,
} from 'Store/ibex/checkouts/sections/default';
import {
  InvestorCheckoutState,
  SectionsId,
  sectionsStore,
} from 'Store/ibex/checkouts/sectionsStore';
import type {Section} from 'Store/ibex/checkouts/sectionsStore';
import type {Deal, Investor} from 'Utility/investorFlow/entity';

/**
 * These functions are separated from the sectionsStore because they rely on
 * using the defaultSectionState which causes circular dependencies if imported
 * by a svelte component that is included in Store/ibex/checkouts/sections/default
 */

let currentInvestor: Investor;
let currentDeal: Deal;

const getCurrentValues = (): void => {
  currentInvestor = get(investor);
  currentDeal = get(deal);
};

const baseSectionState = (): Section[] => {
  if (currentDeal.free_shares_deal) {
    return freeSharesSectionState;
  }
  return defaultSectionState;
};

export const initializeSectionsStore = () => {
  getCurrentValues();

  sectionsStore.set(baseSectionState().filter(showSection));

  updatePaymentSection();
};

export const updatePaymentSection = (): void => {
  if (showPayment()) {
    // Update payment section for funded investors.
    sectionsStore.updateSection(
      sectionsStore.findSectionById(SectionsId.STAGE_PAYMENT),
      {
        finished: currentInvestor.is_funded,
      }
    );
  }
};

export const showSection = (section: Section) => {
  getCurrentValues();
  if (!currentInvestor) return true;

  const {
    checkout_state,
    is_agreement_reset,
    skip_terms_and_conditions,
    skip_oci_accreditation_section,
  } = currentInvestor;
  const {free_shares_deal} = currentDeal;

  const displayVerificationsSection = get(dealFlags).enable_506c_improvements;

  switch (section.id) {
    case SectionsId.STAGE_VERIFICATIONS: {
      return displayVerificationsSection && !skip_oci_accreditation_section;
    }
    case SectionsId.STAGE_INVESTOR_CONFIRMATION: {
      return !skip_oci_accreditation_section && !displayVerificationsSection;
    }
    case SectionsId.STAGE_TERMS_CONDITIONS: {
      return (
        !skip_terms_and_conditions || (free_shares_deal && !is_agreement_reset)
      );
    }
    case SectionsId.STAGE_PAYMENT: {
      return showPayment();
    }
    case SectionsId.STAGE_AGREEMENT_RESUBMISSION: {
      return (
        skip_terms_and_conditions &&
        (checkout_state === InvestorCheckoutState.AGREEMENT_RESUBMISSION ||
          (is_agreement_reset &&
            (fundedOrEnoughToBeFunded() || free_shares_deal)))
      );
    }
    case SectionsId.STAGE_DOCUMENT_UPLOAD: {
      return showDocumentUpload();
    }
    default: {
      return true;
    }
  }
};

const fundedOrEnoughToBeFunded = (): boolean => {
  const {
    allocated_amount,
    enough_total_funds_plus_pending_to_be_funded,
    investment_amount,
    is_funded,
  } = currentInvestor;

  return (
    is_funded ||
    ((investment_amount > 0 || allocated_amount > 0) &&
      enough_total_funds_plus_pending_to_be_funded)
  );
};

export const updateAvailableSections = (): void => {
  getCurrentValues();

  sectionsStore.update(sections => {
    if (
      !sections.find(({id}) => id === SectionsId.STAGE_AGREEMENT_RESUBMISSION)
    )
      sections.push(
        baseSectionState().find(
          ({id}) => id === SectionsId.STAGE_AGREEMENT_RESUBMISSION
        )
      );

    return sections.filter(showSection);
  });

  updatePaymentSection();
};

export const pushDocumentSection = (): void => {
  getCurrentValues();

  if (!showDocumentUpload()) return;

  sectionsStore.update(sections => {
    sections.push(
      baseSectionState().find(({id}) => id === SectionsId.STAGE_DOCUMENT_UPLOAD)
    );
    return sections;
  });
};

const showDocumentUpload = (): boolean => {
  return (
    currentInvestor.checkout_state === InvestorCheckoutState.DOCUMENT_UPLOAD
  );
};

const showPayment = (): boolean => {
  return !currentDeal?.prevent_payments && !currentDeal.free_shares_deal;
};
