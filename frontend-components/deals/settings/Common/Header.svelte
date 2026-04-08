<script lang="ts">
  export let heading = '';
  export let description = '';
  export let hasPadding = false;
  export let buttonHeader = false;
</script>

<header
  class="d-flex"
  class:has-padding={hasPadding}
  class:justify-content-between={buttonHeader}
  class:flex-wrap={buttonHeader}
  data-testid="header"
>
  <div class="heading" data-testid="heading">
    <div class="mb-1">
      {heading}
    </div>
    {#if description}
      <div class="description" data-testid="description">
        {description}
      </div>
    {/if}
  </div>

  {#if buttonHeader}
    <div class="header-button">
      <slot name="header-button" />
    </div>
  {/if}
</header>

<style lang="postcss">
  header > :global(*) + :global(*) {
    margin-top: 4px !important;
  }

  .heading {
    color: #101828;
    font-size: 1.125rem; /* 18px */
    font-weight: 500;
    line-height: 1.5555555; /* 28 / 18 */
    margin: 0;
  }

  .description {
    color: #667085;
    font-family: Inter, sans-serif;
    font-size: 0.875rem; /* 14px */
    font-weight: 400;
    line-height: 1.4285714; /* 20 / 14 */
    margin: 0;
  }

  .has-padding {
    padding: 1.5rem 2rem 0.25rem;
  }
</style>
