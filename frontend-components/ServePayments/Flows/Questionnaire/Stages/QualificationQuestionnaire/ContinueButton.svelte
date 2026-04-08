<script lang="ts">
  import {
    PaymentsStepName,
    SectionName,
    launchChecklistStore,
  } from 'Components/Common/SideNavigationMenu/launchChecklist/launchChecklistStore';
  import {navLinksStore} from 'Store/navLinksStore';
  import {
    currentQuestion,
    answers,
    questions,
    currentAnswer,
    onboardingStage,
    OnboardingStage,
  } from 'Store/servePaymentsStore';

  import {ApiTarget} from 'Types/api';

  import api from 'Utility/api';
  import {newQuestions} from 'Utility/servePayments/questionnaire/qualificationQuestionnaire';
  import {getDealIdFromUrl as dealId} from 'Utility/url';

  let caption = 'Next Question';
  let isAnswerProcessed: Promise<void>;

  const processQuestion = async () => {
    isAnswerProcessed = answers.addCurrentAnswer();
    await isAnswerProcessed;
    if (!isLastPage) {
      currentQuestion.loadNext();
    }
    currentAnswer.reset();
  };

  const submitForm = async () => {
    const payload = {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
    };

    const response = await api.post(
      ApiTarget.V1,
      `deals/${dealId()}/payment_onboarding/questionnaire/qualification_questionnaire/submit`,
      payload
    );

    if (response.ok) {
      const json = await response.json();
      onboardingStage.set(json.onboardingStage);

      updateQualificationQuestionnaireStep();
      await navLinksStore.fetchNavLinks();
    }
  };

  const updateQualificationQuestionnaireStep = () => {
    const isQuestionnaireComplete =
      $onboardingStage !== OnboardingStage.QualificationQuestionnaire;

    launchChecklistStore.updateProgress(
      SectionName.PAYMENTS,
      PaymentsStepName.COMPLETE_QUALIFICATION_SURVEY,
      isQuestionnaireComplete
    );
  };

  const buttonAction = () => (isLastPage ? submitForm() : processQuestion());

  const answerIsNotEmptyInput = () => {
    if ('input' in $currentAnswer) {
      return 'value' in $currentAnswer && $currentAnswer.value !== '';
    }
    return true;
  };

  $: isLastPage = !newQuestions($questions).length;
  $: disabled =
    !isLastPage &&
    (!answerIsNotEmptyInput() || !Object.keys($currentAnswer).length);
  $: if (isLastPage) {
    caption = 'Submit';
  }
</script>

<div class="container mt-5">
  <div class="row">
    <div class="col text-center">
      {#await isAnswerProcessed}
        <button class:disabled disabled class="btn btn-primary">
          Processing...
        </button>
      {:then}
        <button
          class:disabled
          {disabled}
          on:click={buttonAction}
          class="btn btn-primary"
          data-testid="continue-button"
        >
          {caption}
        </button>
      {/await}
    </div>
  </div>
</div>
