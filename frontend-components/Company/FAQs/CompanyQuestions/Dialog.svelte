<script lang="ts">
  import {getContext, onMount} from 'svelte';
  import {
    questionStore,
    questionsStore,
  } from 'Store/engage/issuer/CompanyQuestionsStore';
  import QuestionsList from './QuestionsList.svelte';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import type {GetContextModal} from 'Types/event';

  import QuestionForm from './QuestionForm.svelte';

  export let message: string = '';
  let showNewForm: boolean = false;

  const {close} = getContext('simple-modal') as GetContextModal;

  onMount(async () => {
    questionsStore.getAllQuestions();
  });

  const showForm = () => {
    showNewForm = true;
  };

  const hideForm = () => {
    showNewForm = false;
  };

  const closeModal = () => {
    alertStore.clear();
    close();
  };

  const resetQuestionForm = () => {
    questionStore.resetQuestion();
  };

  const saveQuestion = async (event: Event) => {
    event.preventDefault();
    await questionsStore.saveQuestion($questionStore);
    hideForm();
    resetQuestionForm();
  };
</script>

<div data-testid="questions-modal">
  <div class="create-form">
    <div class="head-container">
      <div class="head-container__message">{message}</div>
      <button class="btn btn-primary" on:click={showForm}>
        <i class="fas fa-fw fa-plus" /> New Question
      </button>
    </div>
    <div class="alert-container">
      <LocalAlert />
    </div>
    {#if showNewForm}
      <QuestionForm
        question={$questionStore}
        formSubmit={saveQuestion}
        {hideForm}
        isCreateForm={true}
      />
    {/if}
  </div>

  <QuestionsList questions={$questionsStore} isModalContext={true} />
  <div class="modal-footer">
    <button type="button" on:click={closeModal} class="btn btn-link">
      Close
    </button>
  </div>
</div>

<style>
  .create-form {
    padding: 0 1rem;
  }

  .head-container {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 1rem;
    flex-wrap: wrap;
  }

  @media screen and (min-width: 400px) {
    .head-container {
      justify-content: space-between;
    }
  }

  .alert-container {
    padding-top: 1.5rem;
  }

  .head-container__message {
    font-size: calc(1.3rem + 0.6vw);
    font-weight: 700 !important;
    color: #857f7a !important;
  }
</style>
