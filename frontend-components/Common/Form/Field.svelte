<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {create as validation} from 'Utility/validations/validations';
  import errors from 'Store/FormValidationStore';
  import {newStyleStore} from 'Store/newStyleStore';

  export let name = '';
  export let value = '';
  export let label = '';
  export let type = '';
  export let validate: string = '';
  export let required = false;
  export let disabled = false;
  export let placeholder = '';

  const dispatch = createEventDispatcher();

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const inputType = (node: any) => {
    node.type = type;
  };

  const isValid = (): boolean => {
    return !Object.values($errors).some(field => field.error);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const onInput = (event: any) => {
    if (validate) validation(validate, name, value).validate();

    return dispatch('input', {isValid: isValid(), data: event.target.value});
  };
</script>

<div class="form-group" class:new-style={$newStyleStore}>
  <label for={name}>{label}</label>
  <input
    id={name}
    {name}
    use:inputType
    bind:value
    class={`form-control ${$$props.class}`}
    class:is-invalid={$errors?.[name]?.error}
    {required}
    {disabled}
    on:input={onInput}
    {placeholder}
    class:disabled
  />
  <div class="invalid-feedback" data-testid="error-message">
    {$errors?.[name]?.fullErrorMessage}
  </div>
</div>

<style lang="scss">
  .new-style {
    label {
      color: var(--Gray-700, #344054);
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.25rem;
    }

    input {
      border-radius: 0.25rem;
      border: 1px solid var(--Gray-300, #d0d5dd);
      background: var(--white, #fff);
      box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
    }

    .disabled {
      background: var(--Gray-50, #f9fafb);
    }
  }
</style>
