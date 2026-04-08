<script lang="ts">
  import Question from 'Components/Engage/Faqs/Question.svelte';
  import type {Faqs} from 'Store/engageStore';
  import {faqsData} from 'Store/engageStore';

  let data: Array<Faqs>;

  faqsData.subscribe((value: Array<Faqs>) => {
    data = value;
  });
</script>

<div class="wrapper" data-testid="main-faqs">
  {#if data.length !== 0}
    <div class="faqs" data-testid="faqs">
      {#each data as entry}
        <Question {entry} />
      {/each}
    </div>
  {:else}
    <div class="no-data" data-testid="no-data">
      <p>There are no FAQ's to show.</p>
    </div>
  {/if}
</div>

<svelte:head>
  <style>
    @import '../Common/TextEditor/css/quill.snow.css';
  </style>
</svelte:head>

<style>
  .wrapper {
    display: flow-root;
    max-width: 58.75rem;
    width: auto;
    height: auto;
    margin: auto;
    position: relative;
    margin-top: 1rem;
    margin-bottom: 1rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.375rem;
    color: #595959;
  }

  .no-data {
    display: flex;
    justify-content: center;
    font-size: 0.875rem;
    color: #262626;
    margin-top: 1.25rem;
    background-color: none;
  }

  .faqs {
    background-color: #ffffff;
    padding: 0.5rem 1rem;
    border-radius: 0.25rem;
  }
</style>
