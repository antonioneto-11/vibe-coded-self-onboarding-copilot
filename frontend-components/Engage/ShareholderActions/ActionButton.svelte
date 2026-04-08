<script lang="ts">
  export let onClickHandler: Function = null;
  export let href: string = null;
  export let target: string = '_blank';
  export let testId: string = '';
  export let content: string;
</script>

{#if href}
  <a
    {href}
    {target}
    class="btn btn-outline change-button"
    data-testid="action-button-{testId}">{content}</a
  >
{:else}
  <button
    type="button"
    data-testid="action-button-{testId}"
    class="btn btn-outline change-button"
    on:click={onClickHandler()}
  >
    {content}
  </button>
{/if}

<style lang="postcss">
  .change-button {
    border: 0.065rem solid #d0d5dd;
    box-shadow: 0 0.065rem 0.125rem rgba(16, 24, 40, 0.05);
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    padding: 0.625rem 1rem;
    min-width: 10rem;
    color: #344054;

    &:hover {
      background: #f5f5f5;
    }
  }
</style>
