<script lang="ts">
  import {questions, answers} from 'Store/servePaymentsStore';

  import {newQuestions} from 'Utility/servePayments/questionnaire/qualificationQuestionnaire';

  // since we support old question in .yml config
  // this var needed to be hardcode to make UI correct
  // ideally this const should be equal $questions.length
  const totalQuestionCount = 3;

  const minValue = 0;
  const maxValue = 100;
  let currentValue = 0;

  $: {
    if (!newQuestions($questions).length) {
      currentValue = 100;
    } else {
      currentValue = ($answers.length * 100) / totalQuestionCount;
    }
  }
</script>

<div class="progress mb-3">
  <div
    class="progress-bar"
    role="progressbar"
    style="width: {currentValue}%"
    aria-valuenow={currentValue}
    aria-valuemin={minValue}
    aria-valuemax={maxValue}
  />
</div>

<style>
  .progress {
    height: 3px;
  }
</style>
