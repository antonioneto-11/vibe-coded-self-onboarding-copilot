<script lang="ts">
  import SectionHeading from './SectionHeading.svelte';
  import SectionStep from './SectionStep.svelte';

  type Step = {
    name: string;
    target: string;
    isComplete?: boolean;
  };

  export let name: string;
  export let pathname: string;
  export let progress: Step[];

  $: completedCount = progress.filter(({isComplete}) => isComplete).length;
  $: stepCount = progress.length;

  const isActive = window.location.pathname === pathname;
</script>

<div
  class="outer-container"
  class:is-inactive={!isActive}
  data-is-active={isActive}
  data-testid={`section-${name}`}
>
  {#if isActive}
    <SectionHeading {completedCount} {name} {pathname} {stepCount} />
    <div class="inner-container" data-testid={`section-${name}-steps`}>
      {#each progress as step}
        <SectionStep
          name={step.name}
          target={step.target}
          isComplete={step.isComplete}
        />
      {/each}
    </div>
  {:else}
    <SectionHeading {name} {pathname} {completedCount} {stepCount} />
  {/if}
</div>

<style lang="scss">
  .outer-container {
    border: 2px solid #f2f4f7;
    border-radius: 24px;
    position: relative;
  }

  .is-inactive {
    border-color: transparent;
  }

  .inner-container {
    padding: 0 1rem 1rem;
  }
</style>
