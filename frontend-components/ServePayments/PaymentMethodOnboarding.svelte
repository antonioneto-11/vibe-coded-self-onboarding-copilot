<script lang="ts">
  import {onMount} from 'svelte';

  import type {InvestorName} from 'Store/servePaymentsStore';

  import {
    onboardingStage as currentOnboardingStage,
    OnboardingStage,
  } from 'Store/servePaymentsStore';

  import EscrowFlow from 'Components/ServePayments/Flows/Escrow.svelte';
  import QuestionnaireFlow from 'Components/ServePayments/Flows/Questionnaire.svelte';
  import {
    launchChecklistStore,
    PaymentsStepName,
    SectionName,
  } from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';
  import {isEscrow} from 'Components/Common/SideNavigationMenu/helpers';

  // These parameters are for the online questionnaire (Questionnaire page)
  export let investorName: InvestorName;

  export let onboardingStage: OnboardingStage;
  export let escrowPossible = false;

  const escrowFlowStages = [
    OnboardingStage.EscrowAccountApplication,
    OnboardingStage.EscrowApplicationReview,
  ];

  const questionnaireFlowStages = [
    OnboardingStage.QualificationQuestionnaire,
    OnboardingStage.PayoutAccountDetails,
    OnboardingStage.DigitalPaymentsConnection,
    OnboardingStage.ManualReviewRequired,
    OnboardingStage.Offline,
  ];

  onMount(() => {
    currentOnboardingStage.set(onboardingStage);

    currentOnboardingStage.subscribe(stage => {
      if (isEscrow(stage)) {
        launchChecklistStore.updateProgress(
          SectionName.PAYMENTS,
          PaymentsStepName.ESCROW_ACCOUNT_APPLICATION,
          ['escrowApplicationReview', 'pass'].includes(stage)
        );
        launchChecklistStore.updateProgress(
          SectionName.PAYMENTS,
          PaymentsStepName.REVIEW_AND_ACCOUNT_SETUP,
          stage === 'pass'
        );
      }
    });
  });
</script>

<div class="container">
  {#if escrowFlowStages.includes($currentOnboardingStage)}
    <EscrowFlow {escrowPossible} />
  {:else if questionnaireFlowStages.includes($currentOnboardingStage)}
    <QuestionnaireFlow {investorName} {escrowPossible} />
  {/if}
</div>
