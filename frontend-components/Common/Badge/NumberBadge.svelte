<script lang="ts">
  export let badge: number = 0;
</script>

{#if badge}
  <div class="bagdeTab" data-testid="bagdeTab">{badge}</div>
{/if}

<style lang="postcss">
  .bagdeTab {
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    padding: 0.125rem 0.5rem;
    min-width: 1.5rem;
    height: 1.375rem;
    background: #f2f4f7;
    border-radius: 1rem;
    flex: none;
    order: 0;
    flex-grow: 0;
    margin-left: 0.5rem;
  }
</style>
