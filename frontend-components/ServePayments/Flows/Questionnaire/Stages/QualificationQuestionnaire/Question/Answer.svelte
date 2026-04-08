<script lang="ts">
  import type {Answer} from 'Store/servePaymentsStore';

  import {QuestionType, currentQuestion} from 'Store/servePaymentsStore';

  import Input from 'Components/ServePayments/Flows/Questionnaire/Stages/QualificationQuestionnaire/Question/Input.svelte';
  import Radio from 'Components/ServePayments/Flows/Questionnaire/Stages/QualificationQuestionnaire/Question/Radio.svelte';

  export let option: Answer;
</script>

<div>
  {#if $currentQuestion.questionType === QuestionType.Radio}
    <Radio {option} />
  {/if}

  {#if $currentQuestion.questionType === QuestionType.Input}
    <Input {option} />
  {/if}
</div>
