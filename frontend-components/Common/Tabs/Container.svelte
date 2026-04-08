<script lang="ts">
  export let title: string = '';
</script>

<div class="modal-content-wrapper" data-testid="tab-container">
  {#if title}
    <div class="title" data-testid="container-title">
      {title}
    </div>
  {/if}
  <slot />
</div>

<style lang="scss">
  .modal-content-wrapper {
    padding: 1.5rem;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--6, 1.5rem);
    align-self: stretch;
    border-radius: 1rem;
    border: 1px solid var(--Gray-200, #eaecf0);
  }

  .title {
    color: #354764;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.75rem;
    border-bottom: solid 1px #eaecf0;
    padding-bottom: 0.5rem;
    margin-bottom: 1.5rem;
  }
</style>
