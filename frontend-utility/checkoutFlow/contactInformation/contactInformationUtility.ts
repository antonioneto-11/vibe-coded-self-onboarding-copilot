import CorporationProfileForm from 'Components/ibex/checkouts/sections/ContactInformation/CorporationProfileForm.svelte';
import TrustProfileForm from 'Components/ibex/checkouts/sections/ContactInformation/TrustProfileForm.svelte';
import IndividualProfileForm from 'Components/ibex/checkouts/sections/ContactInformation/IndividualProfileForm.svelte';
import JointProfile from 'Components/ibex/checkouts/sections/ContactInformation/JointProfile.svelte';
import ManagedProfileForm from 'Components/ibex/checkouts/sections/ContactInformation/ManagedProfileForm.svelte';
import UnsupportedRegionAlert from 'Components/ibex/checkouts/alerts/UnsupportedRegionAlert.svelte';
import ProfileList from 'Components/ibex/checkouts/sections/ContactInformation/ProfileList.svelte';
import SelectEntity from 'Components/ibex/checkouts/sections/ContactInformation/SelectEntity.svelte';
import {InvestorProfileSteps} from 'Store/investorProfile/currentStepStore';

type InvestorProfileEvent = {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  zipCode: string;
  country: string;
  subTotalAmount: number;
};

export const dispatchInvestorProfileEvent = (
  investorProfileEvent: InvestorProfileEvent
) => {
  document.dispatchEvent(
    new CustomEvent('GTM-EVENT:INVESTOR_PROFILE', {
      detail: investorProfileEvent,
    })
  );
};

export const STEPS_COMPONENTS = {
  [InvestorProfileSteps.SELECT]: ProfileList,
  [InvestorProfileSteps.SELECT_TYPE]: SelectEntity,
  [InvestorProfileSteps.CREATE_INDIVIDUAL]: IndividualProfileForm,
  [InvestorProfileSteps.CREATE_CORPORATION]: CorporationProfileForm,
  [InvestorProfileSteps.CREATE_TRUST]: TrustProfileForm,
  [InvestorProfileSteps.CREATE_MANAGED]: UnsupportedRegionAlert,
  [InvestorProfileSteps.CREATE_JOINT]: JointProfile,
};

// won't be needed after managed profiles are enabled without a flag
export const STEPS_COMPONENTS_MANAGED = {
  ...STEPS_COMPONENTS,
  [InvestorProfileSteps.CREATE_MANAGED]: ManagedProfileForm,
};

export const generateSteps = (
  flags: {
    enableIraProfile: boolean;
  },
  currentStep: string
) => {
  if (flags.enableIraProfile && currentStep === 'create_managed_profile')
    return STEPS_COMPONENTS_MANAGED;

  return STEPS_COMPONENTS;
};
