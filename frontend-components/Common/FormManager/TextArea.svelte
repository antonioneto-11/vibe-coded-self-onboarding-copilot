<script lang="ts">
  import {createField} from 'felte';
  import {ValidationMessage} from '@felte/reporter-svelte';

  export let name: string = '';
  export let value: string = '';
  export let label: string = '';
  export let rows: number = 3;
  export let placeholder: string = '';
  export let required: boolean = false;
  export let disabled: boolean = false;
  export let isFocused: boolean = true;
  export let maxlength: number = null;

  const {field} = createField(name);
</script>

<div class="form-group">
  {#if label}
    <label for={name} style={$$props.labelStyle}>{label}</label>
  {/if}

  <textarea
    id={name}
    {name}
    {rows}
    {maxlength}
    bind:value
    use:field
    class={`form-control ${$$props.class}`}
    class:is-focused={isFocused}
    {placeholder}
    {required}
    {disabled}
    data-testid="textarea-{name}"
  />
</div>
<ValidationMessage for={name} let:messages={message}>
  {#if message}
    <div class="error-message" data-testid="error-message">
      {message}
    </div>
  {/if}
</ValidationMessage>

<style>
  textarea {
    &.is-focused {
      color: #353331;
      background-color: #fff;
      border-color: #70dbd4;
      box-shadow:
        inset 0 1px 1px rgb(0 0 0 / 8%),
        0 0 0 0.2rem rgb(41 163 155 / 25%);
    }
  }

  .error-message {
    width: 100%;
    margin-top: 0.25rem;
    font-size: 80%;
    color: #cc5c33;
  }
</style>
