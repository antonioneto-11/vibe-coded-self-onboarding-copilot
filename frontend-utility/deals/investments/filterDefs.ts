import type {Filter} from 'Catalyst/components/Table/ContextComponents/utils/tableContext';
import type {DealFeatureFlags} from 'Types/deals/dealFeatureFlags';
import type {Deal} from 'Types/deals/deals';
import {DealKind} from 'Types/deals/deals';

type Option = {key: string; label: string};

// Base status options - always available
const BASE_STATUS_OPTIONS: Option[] = [
  {key: 'started', label: 'Investment started'},
  {key: 'paid', label: 'Payment received'},
  {key: 'review_required', label: 'In review'},
  {key: 'processed', label: 'Processed'},
  {key: 'complete', label: 'Complete'},
  {key: 'cancelled', label: 'Investment cancelled'},
];

// Committed status - only for non-free-shares deals or when payments disabled
const COMMITTED_STATUS_OPTION: Option = {key: 'committed', label: 'Committed'};

// For display in filter UI when all options needed (e.g., loading state)
export const STATUS_OPTIONS: Option[] = [
  {key: 'started', label: 'Investment started'},
  COMMITTED_STATUS_OPTION,
  {key: 'paid', label: 'Payment received'},
  {key: 'review_required', label: 'In review'},
  {key: 'processed', label: 'Processed'},
  {key: 'complete', label: 'Complete'},
  {key: 'cancelled', label: 'Investment cancelled'},
];

// Base substatus options - always available
const BASE_SUBSTATUS_OPTIONS: Option[] = [
  {
    key: 'underfunded',
    label: 'Additional payment needed to complete investment',
  },
  {key: 'sign_agreement', label: 'Agreement pending signature'},
  {key: 'awaiting_countersignature', label: 'Awaiting Issuer countersignature'},
  {
    key: 'waiting_micro_deposit',
    label: 'Bank account verification in progress',
  },
  {key: 'payment_in_transit', label: 'Bank payment in progress'},
  {key: 'dispute_lost', label: "Dispute resolved in investor's favour"},
  {
    key: 'overfunded',
    label: 'Excess funds received - agreement update required',
  },
  {key: 'select_investment_amount', label: 'Investment amount not selected'},
  {key: 'invested', label: 'Investment complete'},
  {key: 'cancelled', label: 'Investment withdrawn by investor'},
  {
    key: 'confirm_accreditation',
    label: 'Investor accreditation status not yet selected',
  },
  {key: 'dispute_in_progress', label: 'Investor dispute under review'},
  {
    key: 'pending_issuer_review',
    label: 'Investor documents pending issuer review',
  },
  {
    key: 'losing_ability_to_invest',
    label: 'Payment required to confirm investment',
  },
  {key: 'pay', label: 'Payment required to continue'},
  {
    key: 'losing_locked_price',
    label: 'Payment required to secure current price',
  },
  {key: 'losing_perk', label: 'Payment required to secure perk eligibility'},
  {
    key: 'payment_unsuccessful',
    label: 'Payment unsuccessful - updated payment required',
  },
  {key: 'provide_contact_information', label: 'Personal information required'},
  {key: 'refunded', label: 'Refund issued to investor'},
  {key: 'resign_agreement', label: 'Updated agreement pending signature'},
  {key: 'expecting_payment', label: 'Wire payment not yet received'},
];

// Requires ta_automations_enabled
const TA_AUTOMATIONS_SUBSTATUS_OPTIONS: Option[] = [
  {key: 'securities_issued', label: 'Securities issued'},
];

// Requires alloy_search_enabled
const ALLOY_SUBSTATUS_OPTIONS: Option[] = [
  {key: 'pending_aml_verification', label: 'Identity verification in progress'},
  {
    key: 'waiting_aml_documents',
    label: 'Documentation required to verify identity',
  },
  {
    key: 'waiting_aml_review',
    label: 'Identity documents under review',
  },
];

// Requires Reg CF deal type
const REG_CF_SUBSTATUS_OPTIONS: Option[] = [
  {key: 'cf_waiting_requirements', label: 'Pending target minimum threshold'},
  {
    key: 'cf_awaiting_disbursements',
    label: 'Rolling close required to accept investment',
  },
  {
    key: 'cf_closing_campaign_active',
    label: 'Investor included in active rolling close',
  },
  {
    key: 'opted_out_material_change',
    label: 'Investor did not confirm participation after material change',
  },
  {key: 'opted_out_closing', label: 'Investor elected to opt out of closing'},
  {
    key: 'material_campaign_active',
    label: 'Investor included in active material change campaign',
  },
];

// Requires REG_D_506_C deal type
const REG_D_506_C_SUBSTATUS_OPTIONS: Option[] = [
  {
    key: 'pending_accreditation_verification',
    label: 'Accreditation documentation required to verify eligibility',
  },
  {
    key: 'new_verification_documents_requested',
    label: 'Additional documentation required to verify accreditation',
  },
  {
    key: 'waiting_third_party_confirmation',
    label: 'Awaiting third party confirmation letter of accreditation',
  },
  {
    key: 'pending_verification_review',
    label: 'Accreditation documents under review',
  },
  {key: 'verification_failed', label: 'Not an accredited investor'},
];

// Requires legacy checkout (enable_investor_checkout = false)
const LEGACY_CHECKOUT_SUBSTATUS_OPTIONS: Option[] = [
  {key: 'complete_and_sign_agreement', label: 'Agreement pending completion'},
];

// For display in filter UI when all options needed (e.g., loading state)
export const SUB_STATUS_OPTIONS: Option[] = [
  ...BASE_SUBSTATUS_OPTIONS,
  ...TA_AUTOMATIONS_SUBSTATUS_OPTIONS,
  ...ALLOY_SUBSTATUS_OPTIONS,
  ...REG_CF_SUBSTATUS_OPTIONS,
  ...REG_D_506_C_SUBSTATUS_OPTIONS,
  ...LEGACY_CHECKOUT_SUBSTATUS_OPTIONS,
];

export const FUNDING_STATE_OPTIONS: Option[] = [
  {key: 'unfunded', label: 'Unfunded'},
  {key: 'underfunded', label: 'Underfunded'},
  {key: 'funded', label: 'Funded'},
  {key: 'overfunded', label: 'Overfunded'},
];

export const investorsFilterDefs: Filter[] = [
  {
    label: 'Status',
    columnKey: 'status',
    filterType: 'text',
    config: {
      options: STATUS_OPTIONS,
      multiple: true,
    },
    apiParam: 'filter_status',
  },
  {
    label: 'Investment Details',
    columnKey: 'sub_status',
    filterType: 'text',
    config: {
      options: SUB_STATUS_OPTIONS,
      multiple: true,
      searchable: true,
    },
    apiParam: 'filter_sub_status',
  },
  {
    label: 'Funding state',
    columnKey: 'funding_state',
    filterType: 'text',
    config: {
      options: FUNDING_STATE_OPTIONS,
      multiple: true,
    },
    apiParam: 'filter_funding_state',
  },
  {
    label: 'Signed date',
    columnKey: 'signed_at',
    filterType: 'date',
    config: {},
    apiParamStart: 'filter_signed_at_start',
    apiParamEnd: 'filter_signed_at_end',
  },
  {
    label: 'Investment Amount',
    columnKey: 'investment_amount',
    filterType: 'number',
    config: {
      prefix: '$',
    },
    apiParamMin: 'filter_investment_amount_min',
    apiParamMax: 'filter_investment_amount_max',
  },
  {
    label: 'Invited date',
    columnKey: 'invited_at',
    filterType: 'date',
    config: {},
    apiParamStart: 'filter_invited_at_start',
    apiParamEnd: 'filter_invited_at_end',
  },
  {
    label: 'Accepted date',
    columnKey: 'accepted_at',
    filterType: 'date',
    config: {},
    apiParamStart: 'filter_accepted_at_start',
    apiParamEnd: 'filter_accepted_at_end',
  },
  {
    label: 'Funded date',
    columnKey: 'funded_at',
    filterType: 'date',
    config: {},
  },
];

type FilterDefsContext = {
  deal: Deal | undefined;
  featureFlags: DealFeatureFlags | undefined;
};

/**
 * Builds status options based on deal configuration.
 * Committed status is only shown for non-free-shares deals or when payments are disabled.
 */
const buildStatusOptions = (featureFlags: DealFeatureFlags): Option[] => {
  const options = [...BASE_STATUS_OPTIONS];

  // Show Committed for non-free-shares deals or when payments are disabled
  if (!featureFlags.free_shares_deal || !featureFlags.payments_enabled) {
    options.push(COMMITTED_STATUS_OPTION);
  }

  return options.sort((a, b) => a.label.localeCompare(b.label));
};

/**
 * Builds substatus options by combining base options with feature-specific options.
 * This additive approach is more performant than filtering - we only include
 * the option groups that apply rather than iterating all options.
 */
const buildSubstatusOptions = (
  deal: Deal,
  featureFlags: DealFeatureFlags
): Option[] => {
  const options = [...BASE_SUBSTATUS_OPTIONS];

  if (featureFlags.ta_automations_enabled) {
    options.push(...TA_AUTOMATIONS_SUBSTATUS_OPTIONS);
  }

  if (featureFlags.alloy_search_enabled) {
    options.push(...ALLOY_SUBSTATUS_OPTIONS);
  }

  if (deal.deal_type === DealKind.REG_CF) {
    options.push(...REG_CF_SUBSTATUS_OPTIONS);
  }

  if (deal.deal_type === DealKind.REG_D_506_C) {
    options.push(...REG_D_506_C_SUBSTATUS_OPTIONS);
  }

  if (!featureFlags.enable_investor_checkout) {
    options.push(...LEGACY_CHECKOUT_SUBSTATUS_OPTIONS);
  }

  return options.sort((a, b) => a.label.localeCompare(b.label));
};

/**
 * Returns filter definitions with status and substatus options based on deal configuration.
 * Call this with deal and feature flags data to get applicable filter options.
 */
export const getApplicableFilterDefs = (
  context: FilterDefsContext
): Filter[] => {
  const {deal, featureFlags} = context;

  // If no data yet, return all options (loading state)
  if (!deal || !featureFlags) return investorsFilterDefs;

  const statusOptions = buildStatusOptions(featureFlags);
  const substatusOptions = buildSubstatusOptions(deal, featureFlags);

  return investorsFilterDefs.map(filter => {
    if (filter.columnKey === 'status' && filter.filterType === 'text') {
      return {
        ...filter,
        config: {...filter.config, options: statusOptions},
      };
    }
    if (filter.columnKey === 'sub_status' && filter.filterType === 'text') {
      return {
        ...filter,
        config: {...filter.config, options: substatusOptions},
      };
    }
    return filter;
  });
};
