<script lang="ts">
  import type {Answer} from 'Store/servePaymentsStore';

  import {currentAnswer} from 'Store/servePaymentsStore';

  export let option: Answer;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const interactWithInput = (e: any) => {
    currentAnswer.set({...option, value: e.target.value, input: true});
  };

  let inputValue: string | undefined = '';

  $: {
    if ('input' in $currentAnswer && 'value' in $currentAnswer) {
      inputValue = $currentAnswer.value as string;
    }
  }
</script>

<label class="w-100">
  <input
    class="form-control"
    type="text"
    value={inputValue}
    on:input={interactWithInput}
  />
</label>
