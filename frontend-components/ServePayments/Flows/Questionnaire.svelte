<script lang="ts">
  import type {InvestorName} from 'Store/servePaymentsStore';

  import {onboardingStage, OnboardingStage} from 'Store/servePaymentsStore';

  import Offline from 'Components/ServePayments/Flows/Questionnaire/Stages/Offline.svelte';
  import QualificationQuestionnaire from 'Components/ServePayments/Flows/Questionnaire/Stages/QualificationQuestionnaire.svelte';
  import DigitalPaymentsConnection from 'Components/ServePayments/Flows/Questionnaire/Stages/DigitalPaymentsConnection.svelte';
  import ManualReviewRequired from 'Components/ServePayments/Flows/Questionnaire/Stages/ManualReviewRequired.svelte';
  import PayoutAccountDetails from 'Components/ServePayments/Flows/Questionnaire/Stages/PayoutAccountDetails.svelte';

  export let investorName: InvestorName;
  export let escrowPossible = false;
</script>

<div data-testid="questionnaire-flow" class="container">
  <h6 class="mt-5 mb-3 font-weight-bold">
    Use this page to set up the payment methods your {investorName.pluralized} will
    use for your offering.
  </h6>
  <div class="mb-5">
    Please fill out the following information to set up your offering's payment
    methods.
  </div>

  {#if $onboardingStage === OnboardingStage.Offline}
    <Offline />
  {:else if $onboardingStage === OnboardingStage.QualificationQuestionnaire}
    <QualificationQuestionnaire
      investorNameSingle={investorName.single}
      {escrowPossible}
    />
  {:else if $onboardingStage === OnboardingStage.DigitalPaymentsConnection}
    <DigitalPaymentsConnection />
  {:else if $onboardingStage === OnboardingStage.ManualReviewRequired}
    <ManualReviewRequired />
  {:else if $onboardingStage === OnboardingStage.PayoutAccountDetails}
    <PayoutAccountDetails />
  {/if}
</div>
