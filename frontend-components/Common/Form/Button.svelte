<!--
  @component Button.svelte
  @deprecated Use Catalyst/components/Button.svelte instead.
  @todo Remove this once a/b test is over.
-->

<script lang="ts">
  import ButtonSpinner from 'Components/Common/Form/ButtonSpinner.svelte';

  export let id: string = '';
  export let label: string = '';
  export let icon: string = '';
  export let disabled: boolean = false;
  export let isLoading: boolean = false;
  export let form: string = null;
  export let slotPosition: 'left' | 'right' = 'right';
  export let type: 'button' | 'reset' | 'submit' = 'submit';
  export let roundedStyle: boolean = false;
</script>

<button
  {type}
  {id}
  {form}
  class={`btn ${$$props.class}`}
  class:rounded-style={roundedStyle}
  disabled={disabled || isLoading}
  data-testid="button-{id}"
  on:click
>
  {#if isLoading}
    <ButtonSpinner />
  {:else}
    <span data-testid="button-{id}-content-wrapper">
      {#if slotPosition === 'left'}
        <slot />
      {/if}

      {#if icon}
        <span><i class={icon} data-testid="button-{id}-icon" /></span>
      {/if}

      {label}

      {#if slotPosition === 'right'}
        <slot />
      {/if}
    </span>
  {/if}
</button>

<style lang="postcss">
  button.btn {
    min-width: 5rem;
    color: var(--dm-text-cta-color, var(--palettes-neutral-0, #ffffff));
    background-color: var(--dm-primary-color, var(--primary, #257a73));
    border: none;
    height: 3rem;
    font-weight: bold;
    cursor: pointer;
    border-radius: 0.25rem;
    padding: 0 1.12rem;

    &.rounded-style {
      border: 1px solid var(--dm-primary-color, var(--primary, #2e9990));
      border-radius: 28px;
      box-shadow: none !important;
      color: var(--dm-primary-color, var(--primary, #257a73));
      font-family: 'Avenir Next';
      font-size: 14px;
      background-color: transparent;

      &:hover:not([disabled]) {
        background-color: var(--dm-primary-color, var(--primary, #257a73));
        color: var(--dm-text-cta-color, white);
      }
    }
  }
  .free-shares-button {
    border-radius: 1.75rem;
    background-color: var(--dm-primary-color, var(--primary, #257a73));
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    width: 100%;
    padding: 0.62rem 1.12rem;
    color: var(--dm-text-cta-color, white);
  }

  button.btn[disabled] {
    cursor: not-allowed;
    background-color: var(
      --dm-cta-background-color-disabled,
      var(--palettes-neutral-200, #e0e0e0)
    );
    color: var(--dm-text-secondary-color, var(--palettes-neutral-500, #9e9e9e));
    border-color: transparent;
  }

  button.rounded-style[disabled] {
    border-color: var(
      --dm-cta-background-color-disabled,
      var(--palettes-neutral-200, #e0e0e0)
    );
    background-color: transparent;
  }
</style>
