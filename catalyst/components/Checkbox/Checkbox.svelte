<script lang="ts">
  import {uid} from 'uid';
  import {Checkbox, Label} from 'flowbite-svelte';
  import {type CheckboxProps, checkboxTvProps} from '.';
  import {cn} from 'Catalyst/cn';

  export let checked: CheckboxProps['checked'] = false;
  export let indeterminate: CheckboxProps['indeterminate'] = false;
  export let disabled: CheckboxProps['disabled'] = false;
  export let invalid: CheckboxProps['invalid'] = false;
  export let label: CheckboxProps['label'] = undefined;

  export let id: CheckboxProps['id'] = uid();
  export let size: CheckboxProps['size'] = 'md';

  $: checkboxTvSlots = checkboxTvProps({
    invalid,
    indeterminate,
    disabled,
    checked,
    size,
  });
  $: klass = $$restProps.class;
</script>

<div class={cn(checkboxTvSlots.wrapper(), 'checkbox-wrapper')}>
  <Checkbox
    {...$$restProps}
    class={cn(
      checkboxTvSlots.base(),
      disabled ? 'disabled-checked-icon' : '',
      klass
    )}
    {indeterminate}
    {disabled}
    {id}
    bind:checked
    on:click
  />

  {#if label}
    <Label
      class={cn(
        checkboxTvSlots.label({invalid, indeterminate, disabled, checked})
      )}
      for={id}
    >
      {label}
    </Label>
  {/if}
</div>

<style lang="postcss">
  .checkbox-wrapper {
    & :global(input[type='checkbox']:indeterminate) {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='2' viewBox='0 0 12 2' fill='none'%3E%3Cpath d='M1.58376 1.75C1.37515 1.75 1.19793 1.67854 1.05209 1.53562C0.90626 1.39271 0.833344 1.21562 0.833344 1.00437C0.833344 0.793125 0.905219 0.614583 1.04897 0.46875C1.19272 0.322917 1.37084 0.25 1.58334 0.25H10.4163C10.6249 0.25 10.8021 0.321459 10.9479 0.464375C11.0938 0.607292 11.1667 0.784375 11.1667 0.995625C11.1667 1.20688 11.0948 1.38542 10.9511 1.53125C10.8073 1.67708 10.6292 1.75 10.4167 1.75H1.58376Z' fill='white'/%3E%3C/svg%3E");
    }

    & :global(input[type='checkbox']:indeterminate:disabled) {
      background-image: url('data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%222%22%20viewBox%3D%220%200%2012%202%22%20fill%3D%22none%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cpath%20d%3D%22M1.58376%201.75C1.37515%201.75%201.19793%201.67854%201.05209%201.53562C0.90626%201.39271%200.833344%201.21562%200.833344%201.00437C0.833344%200.793125%200.905219%200.614583%201.04897%200.46875C1.19272%200.322917%201.37084%200.25%201.58334%200.25H10.4163C10.6249%200.25%2010.8021%200.321459%2010.9479%200.464375C11.0938%200.607292%2011.1667%200.784375%2011.1667%200.995625C11.1667%201.20688%2011.0948%201.38542%2010.9511%201.53125C10.8073%201.67708%2010.6292%201.75%2010.4167%201.75H1.58376Z%22%20fill%3D%22%23677893%22/%3E%3C/svg%3E');
    }

    & :global(input[type='checkbox']:checked) {
      background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="12" height="10" viewBox="0 0 12 10" fill="none"><path d="M4.10417 7.3125L10.3333 1.08333C10.4849 0.930553 10.6616 0.854164 10.8635 0.854164C11.0656 0.854164 11.2431 0.930553 11.3958 1.08333C11.5486 1.23611 11.625 1.41375 11.625 1.61625C11.625 1.81875 11.5513 1.99368 11.404 2.14104L4.64583 8.91666C4.49431 9.06944 4.31757 9.14583 4.11562 9.14583C3.91354 9.14583 3.73611 9.06944 3.58333 8.91666L0.604167 5.9375C0.451389 5.78472 0.375 5.60764 0.375 5.40625C0.375 5.20486 0.451389 5.02778 0.604167 4.875C0.756944 4.72222 0.935208 4.64583 1.13896 4.64583C1.34257 4.64583 1.51847 4.72222 1.66667 4.875L4.10417 7.3125Z" fill="white"/></svg>') !important;
    }

    & :global(input[type='checkbox']:checked:disabled) {
      background-position: center;
      background-repeat: no-repeat;
      background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='12' height='10' viewBox='0 0 12 10' fill='none'><path d='M4.10417 7.31331L10.3333 1.08415C10.4849 0.931369 10.6616 0.85498 10.8635 0.85498C11.0656 0.85498 11.2431 0.931369 11.3958 1.08415C11.5486 1.23692 11.625 1.41456 11.625 1.61706C11.625 1.81956 11.5513 1.99449 11.404 2.14186L4.64583 8.91748C4.49431 9.07026 4.31757 9.14665 4.11562 9.14665C3.91354 9.14665 3.73611 9.07026 3.58333 8.91748L0.604167 5.93831C0.451389 5.78554 0.375 5.60845 0.375 5.40706C0.375 5.20568 0.451389 5.02859 0.604167 4.87581C0.756944 4.72304 0.935208 4.64665 1.13896 4.64665C1.34257 4.64665 1.51847 4.72304 1.66667 4.87581L4.10417 7.31331Z' fill='%23677893'/></svg>") !important;
    }
  }
</style>
