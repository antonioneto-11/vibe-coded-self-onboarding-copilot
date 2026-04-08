<script lang="ts">
  import {uid} from 'uid';
  import {cn} from 'Catalyst/cn';
  import {RadioButtonProps, radioButtonTvProps} from '.';

  export let group: RadioButtonProps['group'] = undefined;
  export let disabled: RadioButtonProps['disabled'] = false;
  export let invalid: RadioButtonProps['invalid'] = false;
  export let label: RadioButtonProps['label'] = undefined;
  export let value: RadioButtonProps['value'] = undefined;
  export let name: RadioButtonProps['name'] = undefined;
  export let labelClass: RadioButtonProps['labelClass'] = undefined;

  export let id: RadioButtonProps['id'] = uid();
  export let size: RadioButtonProps['size'] = 'md';

  $: radioButtonTvSlots = radioButtonTvProps({
    invalid,
    disabled,
    checked: value !== undefined && group === value,
    size,
  });
  $: klass = $$restProps.class;
</script>

<div class={cn(radioButtonTvSlots.wrapper(), 'radio-button-wrapper')}>
  <input
    {...$$restProps}
    class={cn(radioButtonTvSlots.base(), klass)}
    type="radio"
    {value}
    {name}
    {id}
    {disabled}
    bind:group
    on:change
  />
  {#if label}
    <label for={id} class={cn(radioButtonTvSlots.label(), labelClass)}>
      {label}
    </label>
  {/if}
</div>

<style lang="postcss">
  .radio-button-wrapper {
    & :global(input[type='radio']:checked) {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Ccircle cx='5' cy='5' r='2' fill='white'/%3E%3C/svg%3E");
      background-position: center;
      background-repeat: no-repeat;
    }

    & :global(input[type='radio']:checked:disabled) {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 10 10'%3E%3Ccircle cx='5' cy='5' r='2' fill='%23677893'/%3E%3C/svg%3E") !important;
      background-position: center;
      background-repeat: no-repeat;
    }
  }
</style>
