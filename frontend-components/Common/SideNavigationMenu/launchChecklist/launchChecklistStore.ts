import {get, writable} from 'svelte/store';
import type {OnboardingStage} from 'Store/servePaymentsStore';
import {isMenuAvailable} from 'Components/Common/SideNavigationMenu/menuAvailability/menuAvailabilityStore';
import {
  assignedRoles,
  isEscrow,
} from 'Components/Common/SideNavigationMenu/helpers';
import type {Deal, OfflinePaymentProgress} from '../models';

import type {LandingPageProgress} from 'Types/launch_checklist/landingPage';
import type {PaymentsProgress} from 'Types/launch_checklist/payment';
import type {BasicSettingsProgress} from 'Types/launch_checklist/basicSettings';

import {offeringDetailsStore} from 'Store/deals/agreements/offeringDetailsStore';

export enum SectionName {
  OVERVIEW = 'Overview',
  TEAM = 'Team',
  LANDING_PAGE = 'Landing page',
  PAYMENTS = 'Payments',
  BASIC_SETTINGS = 'Basic settings',
}

export enum OverviewStepName {
  SET_OFFERING_NAME = 'Set offering name',
  SET_SECURITY_TYPE = 'Set security type',
  SET_PRICE_PER_UNIT = 'Set price per unit',
  EDIT_PAGE_URL = 'Edit page URL',
  SET_MINIMUM_OFFERING = 'Set minimum offering',
  UPLOAD_TERMS_AND_CONDITIONS = 'Upload terms & conditions',
}

export enum TeamStepName {
  ASSIGN_A_SIGNATORY = 'Assign a signatory',
  ASSIGN_A_PAYMENT_ADMIN = 'Assign a payment admin',
  ASSIGN_A_REVIEWER = 'Assign a reviewer',
}

export enum LandingPageStepName {
  CHOOSE_YOUR_TEMPLATE = 'Choose your template',
  CUSTOMIZE_YOUR_PAGE = 'Customize your page',
}

export enum LandingPageStepTarget {
  CHOOSE_TEMPLATE = 'choose-template',
  CUSTOMIZE_PAGE = 'customize-page',
}

export enum PaymentsStepName {
  ESCROW_ACCOUNT_APPLICATION = 'Escrow account application',
  REVIEW_AND_ACCOUNT_SETUP = 'Review & account setup',
  COMPLETE_QUALIFICATION_SURVEY = 'Complete qualification survey',
  ENTER_PAYOUT_ACCOUNT_INFO = 'Enter payout account info',
  CONNECT_WITH_STRIPE = 'Connect with Stripe',
  BANK_INFORMATION = 'Bank information',
  BENEFICIARY_INFORMATION = 'Beneficiary information',
}

export enum BasicSettingsStepName {
  ADD_SUPPORT_INFORMATION = 'Add support information',
  UPLOAD_LOGOS = 'Upload logos',
  SET_PRESET_PRICES = 'Set preset prices',
  SET_ANCILLARY_FEES = 'Set ancillary fees',
}

const getPaymentMethodType = (stage: OnboardingStage) => {
  if (isEscrow(stage)) {
    return 'Escrow';
  } else if (stage === 'offline') {
    return 'Offline';
  }

  return 'Regular';
};

const getLandingPageSectionProgress = (
  landing_page_progress: LandingPageProgress
) => {
  const progress: Step[] = [
    {
      target: LandingPageStepTarget.CHOOSE_TEMPLATE,
      name: LandingPageStepName.CHOOSE_YOUR_TEMPLATE,
      isComplete: landing_page_progress.is_template_chosen,
    },
    {
      target: LandingPageStepTarget.CUSTOMIZE_PAGE,
      name: LandingPageStepName.CUSTOMIZE_YOUR_PAGE,
      isComplete: landing_page_progress.is_page_customized,
    },
  ];

  return progress;
};

const getPaymentsSectionProgress = (
  stage: OnboardingStage,
  offline_payment_progress: OfflinePaymentProgress,
  payments_progress: PaymentsProgress
) => {
  const progress = {
    Escrow: [
      {
        target: 'escrow-account-application',
        name: PaymentsStepName.ESCROW_ACCOUNT_APPLICATION,
        isComplete: ['escrowApplicationReview', 'pass'].includes(stage),
      },
      {
        target: 'application-review',
        name: PaymentsStepName.REVIEW_AND_ACCOUNT_SETUP,
        isComplete: stage === 'pass',
      },
    ],
    Regular: [
      {
        target: 'qualification_questionnaire',
        name: PaymentsStepName.COMPLETE_QUALIFICATION_SURVEY,
        isComplete: payments_progress.is_qualification_questionnaire_complete,
      },
      {
        target: 'payout_account_info',
        name: PaymentsStepName.ENTER_PAYOUT_ACCOUNT_INFO,
        isComplete: payments_progress.is_payout_account_info_complete,
      },
      {
        target: '#',
        name: PaymentsStepName.CONNECT_WITH_STRIPE,
        isComplete: payments_progress.is_connected_with_stripe,
      },
    ],
    Offline: [
      {
        target: 'bank-information-form',
        name: PaymentsStepName.BANK_INFORMATION,
        isComplete: offline_payment_progress.isBankInformationComplete,
      },
      {
        target: 'beneficiary-information-form',
        name: PaymentsStepName.BENEFICIARY_INFORMATION,
        isComplete: offline_payment_progress.isBeneficiaryInformationComplete,
      },
    ],
  };

  return progress[getPaymentMethodType(stage)];
};

const getBasicSettingsSectionProgress = (
  basic_settings_progress: BasicSettingsProgress
) => {
  const progress: Step[] = [
    {
      target: 'support-information',
      name: BasicSettingsStepName.ADD_SUPPORT_INFORMATION,
      isComplete: basic_settings_progress.has_support_information,
    },
    {
      target: 'logos-upload',
      name: BasicSettingsStepName.UPLOAD_LOGOS,
      isComplete: basic_settings_progress.has_primary_logo,
    },
    {
      target: 'preset-prices',
      name: BasicSettingsStepName.SET_PRESET_PRICES,
      isComplete: basic_settings_progress.has_preset_price,
    },
    {
      target: 'ancillary-fee-settings',
      name: BasicSettingsStepName.SET_ANCILLARY_FEES,
      isComplete: true,
    },
  ];

  return progress;
};

type Step = {
  target: string;
  name:
    | OverviewStepName
    | TeamStepName
    | LandingPageStepName
    | PaymentsStepName
    | BasicSettingsStepName;
  isComplete?: boolean;
  isHidden?: boolean;
};

type Section = {
  name: SectionName;
  pathname: string;
  progress: Step[];
};

type LaunchChecklist = Section[];

const createLaunchChecklistStore = () => {
  const {set, subscribe, update} = writable<LaunchChecklist>([]);

  const initialize = (
    deal: Deal,
    landing_page_progress: LandingPageProgress,
    payments_progress: PaymentsProgress,
    basic_settings_progress: BasicSettingsProgress
  ) => {
    offeringDetailsStore.update(offeringDetails => {
      return {
        ...offeringDetails,
        has_terms_and_conditions: deal.has_terms_and_conditions,
      };
    });

    const overviewSectionProgress: Step[] = [
      {
        target: 'offering-name',
        name: OverviewStepName.SET_OFFERING_NAME,
        isComplete: !!deal.title,
      },
      {
        target: 'security-type',
        name: OverviewStepName.SET_SECURITY_TYPE,
        isComplete: !!deal.security_type,
      },
      {
        target: 'security-price',
        name: OverviewStepName.SET_PRICE_PER_UNIT,
        isComplete: !!deal.price_per_security,
      },
      {
        target: 'page-url',
        name: OverviewStepName.EDIT_PAGE_URL,
        isComplete: deal.page_url_configured,
        isHidden: !deal.shw_onboarding_enabled,
      },
      {
        target: 'minimum-raise-amount',
        name: OverviewStepName.SET_MINIMUM_OFFERING,
        isComplete: !!deal.minimum_raise_amount_cents,
        isHidden: deal.kind !== 'reg_cf',
      },
      {
        target: 'terms-and-conditions',
        name: OverviewStepName.UPLOAD_TERMS_AND_CONDITIONS,
        isComplete: deal.has_terms_and_conditions,
      },
    ];

    set(
      [
        {
          name: SectionName.OVERVIEW,
          pathname: `/deals/${deal.id}/agreement/edit`,
          progress: overviewSectionProgress.filter(step => !step.isHidden),
        },
        {
          name: SectionName.TEAM,
          pathname: `/deals/${deal.id}/team`,
          progress: [
            {
              target: '#',
              name: TeamStepName.ASSIGN_A_SIGNATORY,
              isComplete: assignedRoles().isSignatoryAssigned,
            },
            {
              target: '#',
              name: TeamStepName.ASSIGN_A_PAYMENT_ADMIN,
              isComplete: assignedRoles().isPaymentAdminAssigned,
            },
            {
              target: '#',
              name: TeamStepName.ASSIGN_A_REVIEWER,
              isComplete: assignedRoles().isReviewerAssigned,
            },
          ],
        },
        {
          name: SectionName.LANDING_PAGE,
          pathname: `/deals/${deal.id}/landing_page/edit`,
          progress: getLandingPageSectionProgress(landing_page_progress),
          isHidden: !deal.shw_onboarding_enabled,
        },
        {
          name: SectionName.PAYMENTS,
          pathname: `/deals/${deal.id}/payment_methods`,
          progress: getPaymentsSectionProgress(
            deal.onboarding_stage,
            deal.offline_payment_progress,
            payments_progress
          ),
        },
        {
          name: SectionName.BASIC_SETTINGS,
          pathname: `/deals/${deal.id}/basic_settings/edit`,
          progress: getBasicSettingsSectionProgress(basic_settings_progress),
        },
      ].filter(step => !step.isHidden)
    );
  };

  const updateProgress = (
    sectionName: SectionName,
    stepName:
      | OverviewStepName
      | TeamStepName
      | LandingPageStepName
      | PaymentsStepName
      | BasicSettingsStepName,
    isComplete: boolean
  ) => {
    // #TODO (DMD-6588): The following guard will be safe to remove after the review_page FF is removed from the project.
    if (!get(isMenuAvailable)) return;

    update(currentLaunchChecklist => {
      const launchChecklistClone = [...currentLaunchChecklist];

      const section = launchChecklistClone.find(
        section => section.name === sectionName
      );

      if (typeof section === 'undefined') return launchChecklistClone;

      const step = section.progress.find(step => step.name === stepName);

      if (typeof step === 'undefined') return launchChecklistClone;

      step.isComplete = isComplete;

      return launchChecklistClone;
    });
  };

  const switchPaymentsSection = (stage: OnboardingStage) => {
    update(currentLaunchChecklist => {
      const launchChecklistClone = [...currentLaunchChecklist];

      const paymentsSection = launchChecklistClone.find(
        section => section.name === SectionName.PAYMENTS
      );

      paymentsSection.progress = getPaymentsSectionProgress(
        stage,
        {
          isBankInformationComplete: false,
          isBeneficiaryInformationComplete: false,
        },
        {} as PaymentsProgress
      );

      return launchChecklistClone;
    });
  };

  return {
    set,
    subscribe,
    initialize,
    updateProgress,
    switchPaymentsSection,
  };
};

export const launchChecklistStore = createLaunchChecklistStore();
