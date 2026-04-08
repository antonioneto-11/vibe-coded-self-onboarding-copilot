<script lang="ts">
  import {getContext} from 'svelte';
  import type {GetContextForm} from 'Types/event';
  import {newStyleStore} from 'Store/newStyleStore';

  export let name: string = '';
  export let value: string = '';
  export let label: string = '';
  export let rows: number = 3;
  export let placeholder: string = '';
  export let required: boolean = false;
  export let disabled: boolean = false;
  export let isFocused: boolean = true;

  const {errors, onInput} = getContext('form') as GetContextForm;
</script>

<div class="form-group">
  {#if label}
    <label class:new-label={$newStyleStore} for={name}>{label}</label>
  {/if}

  <textarea
    id={name}
    {name}
    {rows}
    bind:value
    class={`form-control ${$$props.class}
      ${$newStyleStore ? 'new-textarea' : 'textarea'}`}
    class:is-invalid={$errors?.[name]?.error}
    class:is-focused={isFocused}
    {placeholder}
    {required}
    {disabled}
    on:input={onInput}
  />
  <div class="invalid-feedback" data-testid="error-message">
    {$errors?.[name]?.fullErrorMessage}
  </div>
</div>

<style>
  .textarea {
    &.is-focused {
      color: #353331;
      background-color: #fff;
      border-color: #70dbd4;
      box-shadow:
        inset 0 1px 1px rgb(0 0 0 / 8%),
        0 0 0 0.2rem rgb(41 163 155 / 25%);
    }
  }

  .new-textarea {
    border-radius: 4px;
    border: 1px solid var(--Gray-300, #d0d5dd);
    background: var(--white, #fff);
    box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    resize: none;

    &.is-focused {
      border: 1px solid var(--Gray-300, #d0d5dd);
      box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    }
  }

  .new-label {
    color: var(--Gray-700, #344054);
    font-size: 0.875rem;
    font-weight: 500;
    line-height: 1.25rem;
  }
</style>
