<script lang="ts">
  import {currentQuestion} from 'Store/servePaymentsStore';

  import ToggleOnboardingLink from 'Components/ServePayments/ToggleOnboardingLink.svelte';
  import ProgressBar from 'Components/ServePayments/Flows/Questionnaire/Stages/QualificationQuestionnaire/ProgressBar.svelte';
  import Question from 'Components/ServePayments/Flows/Questionnaire/Stages/QualificationQuestionnaire/Question.svelte';
  import ContinueButton from 'Components/ServePayments/Flows/Questionnaire/Stages/QualificationQuestionnaire/ContinueButton.svelte';

  export let investorNameSingle: string;
  export let escrowPossible = false;
</script>

<div class="card" data-testid="questionnaire-question-card">
  <div class="card-body">
    <h4 class="font-weight-bold">
      Online Payment Processing Qualification Survey
    </h4>
    <div class="mb-3">
      Please complete this form in order to setup {investorNameSingle} payments
    </div>
    <ProgressBar />
    <Question />
    <ContinueButton />
  </div>
</div>
{#if $currentQuestion.id === 2 && escrowPossible}
  <div class="toggle-on-boarding-link-margin">
    <ToggleOnboardingLink>
      Looking to setup and escrow account?
    </ToggleOnboardingLink>
  </div>
{/if}

<style>
  .toggle-on-boarding-link-margin {
    margin-top: 2.5em;
  }
</style>
