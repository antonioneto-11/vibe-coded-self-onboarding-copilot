<script lang="ts">
  import type {CompanyQuestion} from 'Store/engage/issuer/CompanyQuestionsStore';
  import {
    questionsStore,
    editQuestionModalStore,
  } from 'Store/engage/issuer/CompanyQuestionsStore';
  import ConfirmationModal from 'Components/Common/Modal/Confirmation.svelte';
  import EditIcon from 'Components/Common/icons/EditIcon.svelte';
  import QuestionForm from './QuestionForm.svelte';
  import {IconButton} from 'Catalyst/components/IconButton';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';

  export let question: CompanyQuestion;
  export let isModalContext: boolean;
  export let isUnifiedNavEnabled: boolean = false;
  let showConfirmationModal: boolean = false;
  let isRequestPending: boolean = false;

  let container: HTMLDivElement;

  const message: string = 'Are you sure to delete this question?';

  const updateQuestion = async () => {
    await questionsStore.updateQuestion(question);
    editQuestionModalStore.close();
  };

  const deleteQuestion = async () => {
    isRequestPending = true;
    await questionsStore.deleteQuestion(question);
    showConfirmationModal = false;
    isRequestPending = false;
  };

  const openConfirmationModal = () => {
    showConfirmationModal = true;
  };

  const toggleEditModal = () => {
    $editQuestionModalStore === question.id
      ? editQuestionModalStore.close()
      : editQuestionModalStore.open(question.id);
  };
</script>

<div
  bind:this={container}
  style={isUnifiedNavEnabled ? 'padding: 0.5rem 0 0 0;' : ''}
>
  <div
    class={isUnifiedNavEnabled ? 'question-unified-nav' : 'question'}
    class:question--modal={isModalContext}
  >
    <div class={isUnifiedNavEnabled ? 'header' : 'question__header'}>
      <span
        class={isUnifiedNavEnabled ? 'title' : 'question__title'}
        data-testId="question__title"
        on:click={toggleEditModal}
      >
        {question.question_statement}
      </span>
      <div class="question__actions">
        {#if isUnifiedNavEnabled}
          <CatalystApp>
            <IconButton
              icon="edit"
              on:click={toggleEditModal}
              data-testId="faq-edit-button"
            />
            <IconButton
              icon="delete"
              on:click={openConfirmationModal}
              data-testId="faq-remove-button"
            />
          </CatalystApp>
        {:else}
          <div
            class="question__icon"
            data-testId="faq-edit-button"
            on:click={toggleEditModal}
          >
            <EditIcon />
          </div>
          <div on:click={openConfirmationModal} data-testId="faq-remove-button">
            <i class="question__icon fas fa-trash-alt" />
          </div>
        {/if}
      </div>
    </div>
    {#if $editQuestionModalStore === question.id}
      <QuestionForm
        bind:question
        formSubmit={updateQuestion}
        hideForm={() => editQuestionModalStore.close()}
        isCreateForm={false}
      />
    {/if}
  </div>
</div>
<ConfirmationModal
  bind:show={showConfirmationModal}
  bind:isButtonDisabled={isRequestPending}
  action={deleteQuestion}
  {message}
/>

<style>
  .question-unified-nav {
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    background: var(--white, #fff);
    box-shadow:
      0px 0.0625rem 0.1875rem 0px rgba(0, 0, 0, 0.1),
      0px 0.0625rem 0.125rem -0.0625rem rgba(0, 0, 0, 0.1);
  }

  .header {
    display: flex;
    align-items: center;
    align-self: stretch;
    flex: 1 0 0;
  }

  .title {
    color: #677893;
    font-size: 1rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.5rem;
    flex: 1;
    cursor: pointer;
  }

  .question {
    background-color: #fff;
    background-clip: border-box;
    border: 0;
    box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.1);
    padding: 16px 10px;
    margin-bottom: 8px;
    width: 100%;
  }

  .question--modal {
    box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.4);
  }

  .question__title {
    font-weight: 600;
    font-size: 18px;
    line-height: 24px;
    flex: 1;
    cursor: pointer;
  }

  .question__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    word-wrap: break-word;
    flex-wrap: wrap;
  }

  .question__actions {
    display: flex;
  }

  .question__icon {
    cursor: pointer;
    margin: 0 5px;
    color: #8c8c8c;
  }
</style>
