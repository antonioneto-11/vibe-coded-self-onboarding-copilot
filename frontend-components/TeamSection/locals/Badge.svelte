<script lang="ts">
  export let text: string;
  export let type: string = 'success';
  export let displayIcon: boolean = false;
  export let inline: boolean = false;
  export let capitalize = true;
  export let isReverse = false;
  export let isDisabled = false;
</script>

<div
  class={`custom-badge ${type}`}
  class:inline
  class:capitalize
  class:disabled={isDisabled}
  class:flex-row-reverse={isReverse}
  data-testid={$$props['data-testid']}
  on:click
  on:keydown
  role="button"
  tabindex="0"
>
  {#if displayIcon}
    <div class="badge-icon-container" data-testid="badge-icon-container">
      <slot name="icon" />
    </div>
  {/if}
  <div class="text-container">
    {text}
  </div>
</div>

<style lang="postcss">
  .custom-badge {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.12rem 0.38rem 0.12rem 0.5rem;
    font-weight: 500;
    font-size: 0.75rem;
    line-height: 1.125rem;
    border-radius: 0.25rem;
    background-color: #ecfdf3;
    color: #027a48;
    cursor: pointer;
  }

  .text-container {
    display: flex;
    align-items: flex-start;
    text-wrap: nowrap;
  }

  .badge-icon-container {
    display: flex;
    padding: 0.11rem 0.5rem 0.125rem 0.5rem;
    justify-content: center;
    align-items: center;
    gap: 0.25rem;
  }

  .capitalize {
    text-transform: capitalize;
  }

  .success {
    background-color: #ecfdf3;
    color: #027a48;
  }

  .blue {
    background-color: #eff8ff;
    color: #175cd3;
  }

  .gray {
    background-color: #f2f4f7;
    color: #344054;
  }

  .orange {
    background-color: #fffaeb;
    color: #b54708;
  }

  .yellow {
    background-color: #fffaeb;
    color: #e6b61a;
  }

  .red {
    background-color: #ffebeb;
    color: #e61a1a;
  }

  .warning {
    background-color: #ffebeb;
    color: #b54708;
  }

  .inline {
    white-space: nowrap;
  }

  .disabled {
    cursor: not-allowed;
    background-color: #f2f4f7;
    color: #667085;
  }
</style>
