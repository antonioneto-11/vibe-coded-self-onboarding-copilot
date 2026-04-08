<script lang="ts">
  import Tooltip from 'Components/Engage/Tooltip.svelte';

  export let id: string = '';
  export let label: string;
  export let type: 'button' | 'reset' | 'submit' = 'submit';
</script>

<Tooltip tooltipText={label} position="top" focusWithin={true}>
  <button
    {id}
    class="icon-button"
    on:click
    {type}
    aria-label={label}
    data-testid="icon-button-{id}"
  >
    <slot />
  </button>
</Tooltip>

<style lang="postcss">
  .icon-button {
    border-radius: 0.25rem;
    padding: 0.5rem;
    border: none;
    width: 2.25rem;
    height: 2.25rem;
    display: inline-flex;
    background-color: unset;

    &:hover,
    &:focus {
      background-color: #f2f4f7;
    }

    & :global(svg) {
      width: 1.25rem;
      height: 1.25rem;
    }
  }
</style>
