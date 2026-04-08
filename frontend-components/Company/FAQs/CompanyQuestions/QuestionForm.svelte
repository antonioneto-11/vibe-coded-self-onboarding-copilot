<script lang="ts">
  import type {CompanyQuestion} from 'Store/engage/issuer/CompanyQuestionsStore';
  import Editor from 'Components/Common/TextEditor/Editor.svelte';

  import {slide} from 'svelte/transition';
  import {sineInOut} from 'svelte/easing';

  export let question: CompanyQuestion;
  export let formSubmit: Function;
  export let hideForm: Function;
  export let isCreateForm: boolean;

  const formLabel = isCreateForm ? "Question's answer" : 'Answer';
  const submitLabel = isCreateForm ? 'Save Question' : 'Update';

  let errors: {[inputName: string]: string} = {};
  let answerBlank: boolean = true;

  const internalFormSubmit = (event: Event) => {
    if (!validateQuestion()) return;

    formSubmit(event);
  };

  const validateQuestion = (): boolean => {
    errors = {};

    if (!question.question_statement)
      errors = {...errors, questionStatement: 'Question statement is required'};

    if (answerBlank) errors = {...errors, answer: 'Answer is required'};

    return Object.keys(errors).length === 0;
  };

  const internalHideForm = () => {
    hideForm();
  };
</script>

<form
  data-testid="question-form"
  class="question__form"
  on:submit|preventDefault={internalFormSubmit}
  transition:slide={{duration: 200, easing: sineInOut}}
>
  <div class="form-group">
    <label class={isCreateForm && 'form-label-create'} for="question_statement"
      >Question</label
    >
    <input
      class="form-control"
      bind:value={question.question_statement}
      placeholder="Enter the question"
      type="text"
      name="question[question_statement]"
      id="question_statement"
      data-testid="question-statement-field"
    />
    {#if errors.questionStatement}
      <div class="invalid-feedback">
        {errors.questionStatement}
      </div>
    {/if}
  </div>
  <div class="form-group">
    <label
      data-testid="answer-label"
      class={isCreateForm && 'form-label-create'}
      for="answer">{formLabel}</label
    >
    <Editor
      id="faq_answer"
      placeholder="Enter the answer"
      bind:content={question.answer}
      bind:isBlank={answerBlank}
      initial={question.answer}
      maxCapacityAlert={'Answer maximum length was reached.'}
    />
    {#if errors.answer}
      <div class="invalid-feedback">
        {errors.answer}
      </div>
    {/if}
  </div>
  <div class="form__buttons-container">
    <button type="button" on:click={internalHideForm} class="btn btn-link">
      Cancel
    </button>
    <button data-testid="submit-button" type="submit" class="btn btn-primary"
      >{submitLabel}</button
    >
  </div>
</form>

<style lang="postcss">
  .question__form {
    padding: 0.625rem 0.1rem;
    transition: max-height 0.3s ease;

    & label {
      font-size: 13px;
      font-weight: 500;
      line-height: 22px;
    }

    & input {
      border: 1px solid #d9d9d9;
      border-radius: 4px;
    }

    & textarea {
      border: 1px solid #d9d9d9;
      border-radius: 4px;
      resize: none;
    }
  }

  .form-label-create {
    font-weight: bold !important;
    font-size: 16px !important;
  }

  .form__buttons-container {
    display: flex;
    flex-direction: column;
  }

  @media screen and (min-width: 400px) {
    .form__buttons-container {
      display: block;
    }
  }

  .invalid-feedback {
    display: block;
  }
</style>
