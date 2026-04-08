<script lang="ts">
  export let row = false;
</script>

<div class="field-container" class:row-container={row} data-testid="field">
  <div class="label">
    <slot name="label" />
  </div>
  <slot name="input" />
  <slot name="description" />
</div>

<style lang="postcss">
  .field-container {
    align-items: flex-start;
    display: flex;
    padding-top: 1.25rem;

    & > * + :global(*) {
      padding-left: 2rem;
    }
  }

  .label {
    width: 50%;
  }

  .row-container {
    flex-direction: column;

    & .label {
      width: 100%;
    }

    & > * + :global(*) {
      padding-left: 0;
      margin-top: 0.375rem;
    }
  }
</style>
