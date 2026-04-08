<script lang="ts">
  import type {AccordionListPayload} from 'Types/ai/Elements/AccordionListElement';
  import Accordion from 'Components/Common/Accordion/Accordion.svelte';

  export let dfPayload: AccordionListPayload = null;

  const isOptionValid = option => {
    if (
      !option ||
      option.text.startsWith('$request') ||
      option.text.startsWith('$session')
    ) {
      return false;
    }

    return true;
  };

  const hasValidOptions = options => {
    for (const option of options) {
      if (isOptionValid(option)) {
        return true;
      }
    }

    return false;
  };
</script>

{#if dfPayload && hasValidOptions(dfPayload.options)}
  <Accordion>
    <div slot="header" class="question-button">{dfPayload.header}</div>
    <div slot="content">
      {#each dfPayload.options as option}
        {#if isOptionValid(option)}
          <p>
            <a
              href={option.uri}
              on:click|stopPropagation
              target="_blank"
              rel="noopener noreferrer">{option.text}</a
            >
          </p>
        {/if}
      {/each}
    </div>
  </Accordion>
{/if}
