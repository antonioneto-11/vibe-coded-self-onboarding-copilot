<script lang="ts">
  import {currentQuestion} from 'Store/servePaymentsStore';

  import Answer from 'Components/ServePayments/Flows/Questionnaire/Stages/QualificationQuestionnaire/Question/Answer.svelte';
</script>

<div data-testid="question">
  <div class="mb-3">{$currentQuestion.title}</div>
  {#each $currentQuestion.options as option}
    <Answer {option} />
  {/each}
</div>
