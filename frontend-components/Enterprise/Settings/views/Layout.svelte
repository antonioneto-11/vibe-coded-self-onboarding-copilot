<script lang="ts">
  export let heading = '';
  export let description = '';
</script>

<div class="separator">
  <div class="separator">
    <header>
      <h3 class="heading">{heading}</h3>
      <div class="description">{description}</div>
    </header>
    <div>
      <slot />
    </div>
  </div>
</div>

<style lang="postcss">
  .separator > :global(*) + :global(*) {
    border-top: 1px solid #eaecf0;
    margin-top: 20px !important;
  }

  header > * + * {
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
    font-size: 0.875rem; /* 14px */
    font-weight: 400;
    line-height: 1.4285714; /* 20 / 14 */
  }
</style>
