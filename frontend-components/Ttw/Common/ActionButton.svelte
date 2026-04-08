<script lang="ts">
  export let onClickHandler: Function = null;
  export let href: string = null;
  export let target: string = '_blank';
  export let testId: string = '';
  export let content: string;
  export let isLoading: boolean = false;
</script>

{#if href}
  <a {href} {target} class="action-button" data-testid="action-button-{testId}"
    >{content}</a
  >
{:else}
  <button
    type="button"
    data-testid="action-button-{testId}"
    class="action-button"
    on:click={onClickHandler()}
    disabled={isLoading}
  >
    {content}
  </button>
{/if}

<style lang="scss">
  .action-button {
    border-radius: 1.75rem;
    background-color: #2e9990;
    color: #ffffff;
    padding: 0.75rem 1.25rem;
    font-size: 1rem;
    line-height: 1.5rem;
    font-weight: 500;
    margin: 0.625rem;

    &:disabled {
      opacity: 0.65;
    }
  }
</style>
