<script lang="ts">
  import {openEnforcementIndex} from 'Store/deals/investors/BackgroundChecksStore';
  import type {Enforcement} from 'Store/deals/investors/BackgroundChecksStore';
  import ArrowDown from 'Components/Common/icons/ArrowDown.svelte';
  import ArrowUp from 'Components/Common/icons/ArrowUp.svelte';
  import EnforcementDetails from 'Components/deals/investors/BackgroundChecks/Enforcements/EnforcementDetails.svelte';

  export let index: number;
  export let enforcement: Enforcement;
</script>

<div>
  <div
    class="d-flex flex-ro justify-content-between"
    class:top-border={index !== 0}
    class:open-enforcement-header={$openEnforcementIndex === index}
  >
    <div class="enforcement-container" data-testid={`enforcement-${index}`}>
      <span class="bold">{enforcement.name}</span>
      <br />
      <span class="bold">Reason:</span>
      <span>{enforcement.reason}</span>
      <br />
      <span class="bold">Confidence:</span>
      <span>{enforcement.confidence}</span>
    </div>
    <div class="d-flex align-items-center justify-content-center pr-4 svg-bold">
      {#if index !== $openEnforcementIndex}
        <button
          class="btn toggle-button"
          data-testid={`open-enforcement-${index}-button`}
          on:click={() => {
            openEnforcementIndex.set(index);
          }}
        >
          <ArrowDown />
        </button>
      {:else}
        <button
          class="btn toggle-button"
          on:click={() => {
            openEnforcementIndex.close();
          }}
        >
          <ArrowUp />
        </button>
      {/if}
    </div>
  </div>
  {#if index === $openEnforcementIndex}
    <EnforcementDetails {enforcement} />
  {/if}
</div>

<style lang="postcss">
  .bold {
    color: #101828;
    font-weight: 500;
  }

  :global(.svg-bold) {
    & :global(path) {
      stroke-width: 1.75;
      stroke: #101828;
    }
  }

  .open-enforcement-header {
    background-color: #f9fafb;
  }

  .enforcement-container {
    padding: 1rem;
    line-height: 1;
  }

  .top-border {
    border-top: 1px solid #eaecf0;
  }

  .toggle-button {
    &:focus,
    &:active {
      box-shadow: none !important;
      outline: none;
    }
  }
</style>
