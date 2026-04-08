<script lang="ts">
  import type {CompanyQuestion} from 'Store/engage/issuer/CompanyQuestionsStore';
  import Question from './Question.svelte';

  export let questions: Array<CompanyQuestion>;
  export let isModalContext: boolean;
  export let isUnifiedNavEnabled: boolean = false;
</script>

<div data-testid="faqs-list">
  <div class={isUnifiedNavEnabled ? '' : 'questions'}>
    {#each questions as question}
      <Question {question} {isModalContext} {isUnifiedNavEnabled} />
    {:else}
      <span class="notice">No questions created yet.</span>
    {/each}
  </div>
</div>

<style>
  .questions {
    padding: 1rem;
    margin-bottom: 0.625rem;
    margin-top: 1rem;
  }
</style>
