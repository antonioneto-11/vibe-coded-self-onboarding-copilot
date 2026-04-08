<script>
  import {newStyleStore} from 'Store/newStyleStore';
</script>

<div
  class={$newStyleStore ? 'new-field-container' : 'field-container'}
  data-testid="field"
>
  <div class="label" class:new-style={$newStyleStore}>
    <slot name="label" />
  </div>
  <slot name="input" />
</div>

<style lang="postcss">
  .field-container {
    align-items: flex-start;
    display: flex;
    padding-top: 1.25rem;

    & > * + :global(*) {
      margin-left: 2rem;
    }
  }

  .new-field-container {
    display: flex;
    align-items: center;
    gap: 1rem;
    width: 100%;

    & > :global(*) + :global(*) {
      width: 50% !important;
      margin: 0 !important;
    }
  }

  .label {
    width: 26.25%;

    &.new-style {
      width: 50%;
    }
  }
</style>
