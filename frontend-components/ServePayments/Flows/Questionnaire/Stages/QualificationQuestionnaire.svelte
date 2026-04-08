<script lang="ts">
  import {onMount} from 'svelte';

  import {alerts} from 'Store/globalStore';
  import {questions, currentQuestion} from 'Store/servePaymentsStore';

  import type {Question} from 'Store/servePaymentsStore';

  import {newQuestions} from 'Utility/servePayments/questionnaire/qualificationQuestionnaire';
  import {getInitialQuestions} from 'Utility/servePayments/questionnaire/qualificationQuestionnaire';

  import ContinueButton from 'Components/ServePayments/Flows/Questionnaire/Stages/QualificationQuestionnaire/ContinueButton.svelte';
  import QuestionCard from 'Components/ServePayments/Flows/Questionnaire/Stages/QualificationQuestionnaire/QuestionCard.svelte';

  export let investorNameSingle: string;
  export let escrowPossible = false;

  let initialQuestions: Array<Question>;

  const loadInitialQuestions = async () => {
    try {
      initialQuestions = await getInitialQuestions();
    } catch (error) {
      alerts.add('danger', error.message, true, true);
      console.error(error);
    }
  };

  onMount(async () => {
    await loadInitialQuestions();

    questions.set(initialQuestions);
    currentQuestion.set(initialQuestions[0]);
  });

  $: isFlowFinished = !newQuestions($questions).length;
</script>

<div data-testid="qualification-questionnaire">
  {#if isFlowFinished}
    <div class="card">
      <div class="card-body">
        <h4 class="my-3 ml-3 font-weight-bold">
          Thank you for completing your Payments Qualification Survey
        </h4>
        <div class="ml-3 mb-3" data-testid="submit-text">
          Please click “submit” to proceed with your onboarding
        </div>
        <ContinueButton />
      </div>
    </div>
  {:else}
    <QuestionCard {escrowPossible} {investorNameSingle} />
  {/if}
</div>
