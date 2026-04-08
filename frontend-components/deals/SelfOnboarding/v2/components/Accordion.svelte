<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import ChevronDownIcon from './ChevronDownIcon.svelte';
  import ChevronUpIcon from './ChevronUpIcon.svelte';

  export let step: number;
  export let title: string;
  export let isOpen: boolean;
  export let value: string = '';
  export let isDisabled: boolean = false;

  const dispatchEvent = createEventDispatcher();

  const id = `Step ${step}: ${title}`;
</script>

<div class="outer-container">
  <button
    id={id + '-trigger'}
    class="toggle-button"
    type="button"
    aria-controls={id}
    aria-expanded={isOpen ? true : false}
    disabled={isDisabled}
    data-testid="accordion-header"
    on:click={() => dispatchEvent('click')}
  >
    <div>
      <span>
        Step {step}: <span class="gray">{title}</span>
      </span>
      <span class="highlight">
        {value}
      </span>
    </div>
    {#if isOpen}
      <ChevronUpIcon />
    {:else}
      <ChevronDownIcon />
    {/if}
  </button>
  {#if isOpen}
    <div
      {id}
      role="region"
      aria-labelledby={id + '-trigger'}
      class="accordion-content"
      data-testid="accordion-content"
    >
      <slot />
    </div>
  {/if}
</div>

<style type="scss">
  .outer-container {
    padding: 0 1.5rem;
    width: 100%;
  }

  .toggle-button {
    align-items: center;
    background: none;
    border: 0;
    border-top: 1px solid #eaecf0;
    color: #101828;
    cursor: initial;
    display: flex;
    font-size: 1.125rem;
    font-weight: 500;
    justify-content: space-between;
    line-height: 2.4444444;
    outline: 0;
    padding: 1.25rem 0;
    width: 100%;

    & .gray {
      color: #667085;
    }
  }

  .highlight {
    color: #2e9990;
  }

  .accordion-content {
    padding: 1.5rem 0;
  }
</style>
