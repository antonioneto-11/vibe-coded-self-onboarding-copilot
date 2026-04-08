<script lang="ts">
  import type {Answer} from 'Store/servePaymentsStore';

  import {currentAnswer} from 'Store/servePaymentsStore';

  export let option: Answer;

  let otherInput: HTMLInputElement;

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const interactWithInput = (e: any) => {
    currentAnswer.set({...option, value: e.target.value});
  };

  const interactWithRadio = () => {
    if (option.input) {
      currentAnswer.set({...option, value: otherInput.value});
    } else {
      currentAnswer.set(option);
    }
  };

  let inputValue = '';

  $: {
    if ('input' in $currentAnswer && 'value' in $currentAnswer) {
      inputValue =
        $currentAnswer.input && $currentAnswer.value
          ? ($currentAnswer.value as string)
          : '';
    }
  }
</script>

<div>
  <label>
    <input
      type="radio"
      data-testid="onboarding-question-radio"
      on:change={interactWithRadio}
      checked={'answerId' in $currentAnswer &&
        $currentAnswer.answerId === option.answerId}
      value={option.answerId}
    />
    {#if option.input}
      {option.text}
      <input
        class="form-control"
        bind:this={otherInput}
        type="text"
        value={inputValue}
        on:click={interactWithInput}
        on:input={interactWithInput}
      />
    {:else}
      {option.text}
    {/if}
  </label>
</div>
