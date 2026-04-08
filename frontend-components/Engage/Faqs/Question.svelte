<script script lang="ts">
  import Accordion from 'Components/Common/Accordion/Accordion.svelte';
  import type {Faqs} from 'Store/engageStore';

  export let entry: Faqs = {
    question: '',
    answer: '',
  };
</script>

<div class="item">
  <Accordion legacyStyled={true} fullWidth>
    <div slot="header" class="question-button">
      {entry.question}
    </div>
    <div slot="content">
      {#each entry.answer as item}
        <li data-testid="li-faqs">
          <div class="ql-editor answer-container">
            {@html item}
          </div>
        </li>
      {/each}
    </div>
  </Accordion>
</div>

<style lang="postcss">
  .item {
    background-color: #fff;
    background-clip: border-box;
    border: 0;

    & ul {
      padding-left: 0;
    }

    & li {
      font-size: 0.875rem;
      list-style: none;
      font-weight: normal;
    }
  }

  .answer-container {
    min-height: 0;
    padding: 0;
  }
</style>
