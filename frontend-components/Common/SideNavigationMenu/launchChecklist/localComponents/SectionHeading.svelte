<script lang="ts">
  import CompleteSectionIcon from './CompleteSectionIcon.svelte';
  import InProgressSectionIcon from './InProgressSectionIcon.svelte';

  export let name: string;
  export let pathname: string;
  export let completedCount: number = undefined;
  export let stepCount: number = undefined;

  $: isComplete = completedCount === stepCount;

  const isActive = window.location.pathname === pathname;
</script>

<a class="outer-container" class:hoverable={!isActive} href={pathname}>
  {#if isComplete}
    <CompleteSectionIcon />
  {:else}
    <InProgressSectionIcon />
  {/if}
  <span class="name" class:is-active={isActive} class:is-complete={isComplete}>
    {name}
  </span>
  <span class="progress-badge">
    <span class="completed-count">{completedCount}</span> / {stepCount}
  </span>
</a>

<style lang="scss">
  .outer-container {
    align-items: center;
    border-radius: 999999999px;
    display: flex;
    gap: 0.5rem;
    padding: 0.75rem 1rem;

    &.hoverable:hover {
      background-color: #f9fafb;
    }

    & * {
      font-family: Inter, sans-serif !important;
    }
  }

  .name {
    color: #677893;
    font-size: 0.875rem;
    font-weight: 600;
    width: 100%;
  }

  .is-active {
    color: #101828;
  }

  .is-complete {
    color: #1e9a90;
  }

  .progress-badge {
    background: #f6f7f9;
    border-radius: 999999999px;
    color: #cacdd2;
    flex-shrink: 0;
    font-size: 0.625rem;
    font-weight: 600;
    padding: 0.25rem 0.5rem;
  }

  .completed-count {
    color: #8a98ae;
  }
</style>
