<script lang="ts">
  import {onMount} from 'svelte';
  import {
    questionStore,
    questionsStore,
    editQuestionModalStore,
  } from 'Store/engage/issuer/CompanyQuestionsStore';
  import QuestionsList from './CompanyQuestions/QuestionsList.svelte';
  import LocalAlert from 'Components/Common/LocalAlert.svelte';
  import QuestionForm from './CompanyQuestions/QuestionForm.svelte';
  import {type CompanyParams} from 'Store/companiesStore';
  import {currentCompany} from 'Store/companiesStore';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Button} from 'Catalyst/components/Button';

  let showNewForm = false;
  export let companyParams: CompanyParams = null;
  export let isUnifiedNavEnabled: boolean = false;

  onMount(async () => {
    if (companyParams) {
      currentCompany.set(companyParams.currentCompany);
    }

    void questionsStore.getAllQuestions();
  });

  const toggleForm = (state: boolean) => {
    showNewForm = state;
    editQuestionModalStore.close();
  };

  const resetQuestionForm = () => {
    questionStore.resetQuestion();
  };

  const saveQuestion = async () => {
    await questionsStore.saveQuestion($questionStore);
    toggleForm(false);
    resetQuestionForm();
  };

  $: {
    if ($editQuestionModalStore) showNewForm = false;
  }
</script>

<div data-testid="faqs-container">
  <div class="content-tab-header">
    {#if !isUnifiedNavEnabled}
      <h2 class="title">FAQs</h2>
      <p class="subtitle">
        Share frequently asked questions with your stakeholders.
      </p>
    {/if}
  </div>
  <div class="faqs-container" data-testid="main-faqs">
    <div data-testid="questions">
      <div class="create-form" style={isUnifiedNavEnabled ? 'padding: 0;' : ''}>
        <div class="alert-container">
          <LocalAlert />
        </div>
        <div
          class="head-container"
          style={isUnifiedNavEnabled ? 'padding: 0.25rem 0;' : ''}
        >
          {#if isUnifiedNavEnabled}
            <CatalystApp>
              <Button
                label="Add new question"
                style="tonal"
                on:click={() => toggleForm(true)}
                data-testid="add-faq-button"
              />
            </CatalystApp>
          {:else}
            <button
              class="btn btn-primary text-capitalize"
              on:click={() => toggleForm(true)}
              data-testid="add-faq-button"
            >
              <i class="add-icon fas fa-fw fa-plus" /> Add New Question
            </button>
          {/if}
        </div>
        {#if showNewForm}
          <div class="form-container" data-testid="form-container">
            <QuestionForm
              question={$questionStore}
              formSubmit={saveQuestion}
              hideForm={() => toggleForm(false)}
              isCreateForm={true}
            />
          </div>
        {/if}
      </div>
      <QuestionsList
        questions={$questionsStore}
        isModalContext={false}
        {isUnifiedNavEnabled}
      />
    </div>
  </div>
</div>

<style>
  .faqs-container {
    max-width: 100%;

    & :global(.permission-modal) {
      color: #2e9990;
      border: 1px solid #2e9990;
      background: transparent;
      width: 100%;
    }
  }

  .create-form {
    padding: 0 1rem;
  }

  .head-container {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
  }

  .add-icon {
    margin-right: 0.3rem;
  }

  .form-container {
    background-color: #fff;
    box-shadow: 0px 1px 4px rgba(0, 0, 0, 0.1);
    padding: 1rem 0.625rem;
    margin-top: 1.5rem;
    width: 100%;
  }

  .alert-container {
    padding: 1.5rem 0;
  }
</style>
