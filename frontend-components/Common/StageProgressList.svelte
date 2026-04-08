<script lang="ts">
  export let stages: string[];
  export let currentStage: string = stages[0];
</script>

<div data-testid="stage-progress-list">
  <ul class="stage-list">
    {#each stages as stage, index}
      <li
        id={stage.toLowerCase().replace(/\s/g, '-')}
        class="stage-item"
        class:current-state={currentStage === stage}
      >
        <div class="stage-shape">
          {#if index < stages.indexOf(currentStage)}
            <i class="fal fa-check" data-testid="checked-stage" />
          {:else}
            <div class="number-inside-shape">{index + 1}</div>
          {/if}
        </div>
        <div class="header-text">{stage}</div>
      </li>
    {/each}
  </ul>
</div>

<style>
  ul,
  li {
    all: unset;
  }

  :root {
    --primary-color: #2e9990;
    --secondary-color: #98a2b3;
  }

  .stage-list {
    display: flex;
    justify-content: center;
    align-items: flex-start;
    gap: 2rem;
  }

  .stage-item {
    color: var(--secondary-color);
    display: flex;
    align-items: center;
    gap: 0.625rem;
  }

  .stage-shape {
    display: flex;
    width: 2rem;
    height: 2rem;
    justify-content: center;
    align-items: center;
    border-radius: 3.125rem;
    border: 1px solid;
  }

  .number-inside-shape {
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 125%;
  }

  .header-text {
    font-size: 1rem;
    font-style: normal;
    font-weight: 500;
    line-height: 125%;
  }

  .current-state {
    color: var(--primary-color);
  }
</style>
