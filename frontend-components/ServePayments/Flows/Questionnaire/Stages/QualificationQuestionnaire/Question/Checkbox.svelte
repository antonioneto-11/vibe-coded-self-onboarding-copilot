<script lang="ts">
  import type {Answer} from 'Store/servePaymentsStore';

  import {currentAnswer} from 'Store/servePaymentsStore';

  export let option: Answer;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const interactWithCheckbox = (e: any) => {
    if (e.target.checked) {
      return currentAnswer.set(option);
    }
    currentAnswer.reset();
  };
</script>

<label>
  <input
    data-testid="checkbox"
    type="checkbox"
    on:change={interactWithCheckbox}
    value={option.answerId}
  />
  {option.text}
</label>
