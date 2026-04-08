<script lang="ts">
  import {getContext} from 'svelte';
  import {newStyleStore} from 'Store/newStyleStore';
  import {cn} from 'Catalyst/cn';
  import type {CustomElementEvent, GetContextForm} from 'Types/event';

  export let name: string = '';
  export let value: string = '';
  export let label: string = '';
  export let helpText: string = '';
  export let placeholder: string = '';
  export let required: boolean = false;
  export let disabled: boolean = false;
  export let customPicker: boolean = false;
  export let isFocused: boolean = false;

  $: selectedColor = value ? value : '#000000';

  const updateColor = (event: CustomElementEvent<HTMLInputElement>) => {
    onInput(event);

    if (event.target.value && !$errors?.[name]?.error) {
      value = event.target.value;
    }
  };

  const {errors, onInput} = getContext('form') as GetContextForm;
</script>

<div class="form-group" class:mb-0={$newStyleStore}>
  {#if label}
    <label for={name} class={$$props.labelClass}>{label}</label>
  {/if}

  <div
    class="input-group"
    class:customPicker
    class:is-focused={isFocused}
    class:new-style={$newStyleStore}
  >
    <div class="input-group-prepend" class:new-style={$newStyleStore}>
      <input
        type="color"
        bind:value
        class="color-picker"
        style="--selectedColor: {selectedColor}"
        class:new-style={$newStyleStore}
      />
    </div>

    <input
      {name}
      id={name}
      {value}
      type="text"
      class={cn(
        `form-control color-picker-input text-uppercase ${$$props.class}`,
        $newStyleStore && 'new-style'
      )}
      class:is-invalid={$errors?.[name]?.error}
      {placeholder}
      {required}
      {disabled}
      on:input={updateColor}
    />
  </div>

  <div class="text-danger" data-testid="error-message">
    {#if $errors?.[name]?.fullErrorMessage}
      <small>{$errors?.[name]?.fullErrorMessage}</small>
    {/if}
  </div>

  <small class="mt-2 form-text text-muted">{helpText}</small>
</div>

<style>
  input[type='color'] {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    width: 3.4rem;
    height: 2.4rem;
    padding: 0;
    border: none;
    cursor: pointer;
    background-color: var(--selectedColor);
  }

  input[type='color']::-webkit-color-swatch {
    border: none;
    border-radius: none;
  }

  input[type='color']::-moz-color-swatch {
    border: none;
    border-radius: none;
  }

  :global(.color-picker).new-style {
    height: 1rem !important;
    margin: 0 !important;
    padding: 0 !important;
    width: 1rem !important;
  }

  .color-picker-input {
    border-left: none;

    &.new-style {
      border: 0;
      box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
      color: #101828;
      font-size: 1rem;
      height: 2.5rem;
      line-height: 1.5;
      margin-left: 0.5rem;
      padding: 0.5rem 0.75rem 0.5rem 0;
    }
  }

  .input-group {
    &.is-focused {
      color: #353331;
      background-color: #fff;
      border-color: #70dbd4;
      box-shadow:
        inset 0 1px 1px rgb(0 0 0 / 8%),
        0 0 0 0.2rem rgb(41 163 155 / 25%);
    }

    &.new-style {
      border: 1px solid #eaecf0;
      border-radius: 4px;
    }
  }

  .customPicker {
    & .input-group-prepend {
      border: 1px solid #b6b2af;
      border-right: none;

      &.new-style {
        align-items: center;
        border: 0;
        display: flex;
        height: 2.5rem;
        padding-left: 0.75rem;
      }
    }

    & input[type='color'] {
      margin: 0.5rem;
      padding: 0.625rem 0.375rem;
      border-radius: 1rem;
      cursor: pointer;
      background-color: var(--selectedColor);
      width: 1.4rem;
      height: 0.4rem;
      border: none;
    }

    &.is-focused {
      color: #353331;
      background-color: #fff;
      border-color: #70dbd4;
      box-shadow:
        inset 0 1px 1px rgb(0 0 0 / 8%),
        0 0 0 0.2rem rgb(41 163 155 / 25%);
    }
  }
</style>
