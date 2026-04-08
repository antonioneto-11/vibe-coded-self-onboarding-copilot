<script lang="ts">
  import {uid} from 'uid';
  import {type TextAreaProps, textAreaTvProps} from '.';
  import {BaseInput} from 'Catalyst/components/BaseInput';
  import {cn} from 'Catalyst/cn';
  import {textAreaSlotsSizeBaseMinimumHeight} from 'Catalyst/tokens/output/text-area';

  type $$Props = TextAreaProps;

  export let id: TextAreaProps['id'] = uid();
  export let label: TextAreaProps['label'] = '';
  export let placeholder: TextAreaProps['placeholder'] = '';
  export let ref: HTMLInputElement | HTMLTextAreaElement | null = null;
  export let inputTestId: TextAreaProps['inputTestId'] = `${id}-text-area`;
  export let labelTestId: TextAreaProps['labelTestId'] = 'text-area-label';
  export let value: TextAreaProps['value'] = '';
  export let invalid: TextAreaProps['invalid'] =
    textAreaTvProps.defaultVariants.invalid;
  export let disabled: TextAreaProps['disabled'] =
    textAreaTvProps.defaultVariants.disabled;

  $: textAreaTvSlots = textAreaTvProps({
    invalid,
    disabled,
  });

  $: ref?.setCustomValidity(invalid ? 'Please enter a valid value.' : '');
</script>

<BaseInput
  {...$$restProps}
  {id}
  {labelTestId}
  {invalid}
  {label}
  {disabled}
  {placeholder}
  {value}
>
  <textarea
    bind:this={ref}
    {...$$restProps}
    {id}
    {placeholder}
    {disabled}
    slot="input"
    class={cn(
      textAreaTvSlots.input(),
      `h-[${textAreaSlotsSizeBaseMinimumHeight}]`
    )}
    data-testid={inputTestId}
    bind:value
    on:blur
    on:click
    on:input
    on:focus
  />
</BaseInput>
