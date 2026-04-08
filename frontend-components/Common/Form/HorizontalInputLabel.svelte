<script lang="ts">
  import {newStyleStore} from 'Store/newStyleStore';

  export let label: string = '';
  export let description: string = '';
</script>

<div
  class={$newStyleStore ? 'new-label' : 'label'}
  style={!description ? 'padding-top: 0.6rem;' : ''}
  data-testid="horizontal-input-label"
>
  {label}
  {#if description}
    <span
      class={$newStyleStore ? 'new-description' : 'description'}
      data-testid="horizontal-input-description"
    >
      {description}
    </span>
  {/if}
</div>

<style lang="postcss">
  .new-label {
    display: flex;
    flex-direction: column;
    align-self: stretch;
    color: var(--Gray-800, #1d2939);
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
    margin-right: 1rem;
    flex: 1;

    & .new-description {
      align-self: stretch;
      color: var(--Gray-500, #667085);
      font-weight: 400;
    }
  }

  .label {
    font-size: 0.875rem;
    color: #344054;
    font-weight: 400;
    line-height: 1.25rem;
    margin-bottom: 0.5rem;
    max-width: 17.5rem;
    flex: 1;
    display: flex;
    flex-direction: column;

    & .description {
      color: #667085;
      font-size: 0.875rem;
      line-height: 1.25rem;
    }
  }
</style>
