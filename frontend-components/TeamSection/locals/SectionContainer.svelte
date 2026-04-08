<script lang="ts">
  export let title = '';
  export let description = '';
  export let id = '';
</script>

<section {id} class="outer-container">
  <div class="inner-container">
    <div class="header">
      <span class="title">{title}</span>
      {#if description}
        <p class="description">{description}</p>
      {/if}
    </div>
    <div class="dropdown-divider" />
    <slot />
  </div>
</section>

<style>
  .outer-container {
    border: 1px solid #eaecf0;
    border-radius: 4px;
    box-shadow:
      0px 2px 4px -2px rgba(16, 24, 40, 0.06),
      0px 4px 8px -2px rgba(16, 24, 40, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 2rem;
    padding: 1.5rem;
    width: 100%;
  }

  .inner-container {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    width: 100%;
  }

  .title {
    color: #101828;
    font-size: 1.125rem;
    font-weight: 500;
    line-height: 1.75rem;
  }

  .description {
    color: #667085;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.25rem;
    margin: 0;
  }
</style>
