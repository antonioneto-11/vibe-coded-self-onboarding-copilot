<script lang="ts">
  export let label: string;
  export let description = '';
  export let center = false;
</script>

<div class="outer-container">
  <div
    class="left-container"
    class:self-center={center}
    class:self-start={!center}
  >
    <div class="label">{label}</div>
    {#if description}
      <div class="description">{description}</div>
    {/if}
  </div>
  <div
    class="right-container"
    class:self-center={center}
    class:self-start={!center}
  >
    <slot />
  </div>
</div>

<style lang="scss">
  .outer-container {
    display: flex;

    &:not(:last-child) {
      margin-bottom: 1.25rem;
    }
  }

  .left-container {
    display: flex;
    flex-direction: column;
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.4285714;
    width: 17.5rem;
  }

  .label {
    color: #344054;
  }

  .description {
    color: #667085;
  }

  .right-container {
    margin-left: 2rem;
    width: 32rem;

    & > :global(*) + :global(*) {
      margin-top: 1rem !important;
    }
  }

  .self-start {
    align-self: self-start;
  }

  .self-center {
    align-self: center;
  }
</style>
