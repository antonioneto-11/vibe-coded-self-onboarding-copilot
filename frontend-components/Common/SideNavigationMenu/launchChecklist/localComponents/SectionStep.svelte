<script lang="ts">
  import {onMount} from 'svelte';
  import CompleteStepIcon from './CompleteStepIcon.svelte';
  import InProgressStepIcon from './InProgressStepIcon.svelte';

  export let name: string;
  export let target: string;
  export let isComplete: boolean;

  const checkActive = () => window.location.hash === `#${target}`;

  let isActive = checkActive();

  onMount(() => {
    const handleHashChange = () => {
      isActive = checkActive();
    };

    window.addEventListener('hashchange', handleHashChange);

    return () => window.removeEventListener('hashchange', handleHashChange);
  });
</script>

<a
  class="step"
  class:is-active={isActive}
  class:is-complete={isComplete}
  href={`#${target}`}
  data-testid="step"
>
  {#if isComplete}
    <CompleteStepIcon />
  {:else}
    <InProgressStepIcon />
  {/if}
  {name}
</a>

<style lang="scss">
  .step {
    align-items: center;
    border-radius: 999999999px;
    color: #677893;
    display: flex;
    font-size: 0.875rem;
    gap: 0.5rem;
    padding: 0.5rem 1rem;

    &:hover {
      background-color: #f9fafb;
    }
  }

  .is-active {
    background-color: #f2f4f7;

    &:hover {
      background-color: #f2f4f7;
    }
  }

  .is-complete {
    color: #1e9a90;
  }
</style>
