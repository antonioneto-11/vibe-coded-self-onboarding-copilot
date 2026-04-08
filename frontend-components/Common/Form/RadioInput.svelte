<script lang="ts">
  import {getContext} from 'svelte';
  import type {GetContextForm} from 'Types/event';

  export let onClick = () => {};
  export let name: string = '';
  export let group: string = '';
  export let label: string = '';
  export let value: string = '';
  export let description: string = '';
  export let required: boolean = false;
  export let checked: boolean = false;
  export let isClickableBox: boolean = false;
  let input: HTMLInputElement;

  const {errors, onChange} = getContext('form') as GetContextForm;

  const checkRadioInput = (): void => {
    if (isClickableBox) {
      input.click();
    }
  };

  const onKeyUpHandler = (e: KeyboardEvent) => {
    if (e.code === 'Enter' || e.code === 'NumpadEnter') {
      checkRadioInput();
    }
  };
</script>

<div class="form-group my-0">
  <div
    class="form-check"
    on:click={checkRadioInput}
    on:keyup={onKeyUpHandler}
    tabindex="0"
    data-testid="input-{name}-{value}-box"
    role="button"
  >
    <input
      type="radio"
      {value}
      bind:group
      {name}
      id="{value}-radio"
      on:click|stopPropagation={onClick}
      class="form-check-input"
      on:change
      on:change={() => onChange(name, group)}
      {required}
      {checked}
      data-testid="input-{name}-{value}"
      bind:this={input}
    />

    <label for="{value}-radio" class="form-check-label">
      {@html label}
    </label>

    <div class="form-check-description">{description}</div>
  </div>

  <div class="text-danger" data-testid="error-message">
    {#if $errors?.[name]?.fullErrorMessage}
      <small>{$errors?.[name]?.fullErrorMessage}</small>
    {/if}
  </div>
</div>

<style lang="postcss">
  .form-group {
    font-size: 0.875rem;

    & label {
      font-weight: 500;
    }

    & .form-check-description {
      color: #667085;
    }
  }
</style>
