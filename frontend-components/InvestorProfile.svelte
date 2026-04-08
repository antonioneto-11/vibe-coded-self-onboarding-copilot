<script lang="ts">
  import {onMount} from 'svelte';

  import ProfileList from 'Components/InvestorProfile/ProfileList.svelte';
  import SelectEntity from 'Components/InvestorProfile/SelectEntity.svelte';
  import IndividualProfileForm from 'Components/InvestorProfile/IndividualProfileForm.svelte';
  import JointProfileForm from './InvestorProfile/JointProfileForm.svelte';
  import JointProfileSecondaryForm from './InvestorProfile/JointProfileSecondaryForm.svelte';
  import ExemptionForm from './InvestorProfile/ExemptionForm.svelte';
  import Errors from 'Components/InvestorProfile/Errors.svelte';
  import LoadingSpinner from './ui/LoadingSpinner.svelte';

  import {loading} from 'Store/loadingStore';
  import {selectedProfileId} from 'Store/investorProfile/selectedProfileIdStore';
  import {dealId} from 'Store/investorProfile/dealIdStore';
  import {investorId} from 'Store/investorProfile/investorIdStore';
  import {userEmail} from 'Store/investorProfile/userEmailStore';
  import {
    InvestorProfileSteps,
    currentStep,
  } from 'Store/investorProfile/currentStepStore';

  export let currentProfileId: number;
  export let currentDealId: number;
  export let currentInvestorId: number;
  export let currentEmail: string;
  export let currentUserId: number;

  const STEPS_COMPONENTS = {
    [InvestorProfileSteps.SELECT]: ProfileList,
    [InvestorProfileSteps.SELECT_TYPE]: SelectEntity,
    [InvestorProfileSteps.CREATE_INDIVIDUAL]: IndividualProfileForm,
    [InvestorProfileSteps.CREATE_JOINT]: JointProfileForm,
    [InvestorProfileSteps.CREATE_JOINT_SECONDARY]: JointProfileSecondaryForm,
    [InvestorProfileSteps.EXEMPTION_STATUS]: ExemptionForm,
  };

  onMount(() => {
    selectedProfileId.set(currentProfileId);
    dealId.set(currentDealId);
    investorId.set(currentInvestorId);
    userEmail.set(currentEmail);
  });
</script>

<div class="container">
  <Errors />
  <div
    class="col-0 my-4 d-none"
    class:d-block={$loading}
    data-testid="loading-spinner"
  >
    <LoadingSpinner addMargin={false} />
  </div>

  <svelte:component
    this={STEPS_COMPONENTS[$currentStep]}
    dealId={currentDealId}
    {currentUserId}
  />
</div>
