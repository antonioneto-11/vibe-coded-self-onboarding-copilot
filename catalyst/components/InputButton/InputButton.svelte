<script lang="ts">
  import {getContext} from 'svelte';
  import {Button} from 'flowbite-svelte';
  import {cn} from 'Catalyst/cn';
  import {Icon} from 'Catalyst/components/Icon';
  import {type InputButtonProps, inputButtonTvProps} from '.';
  import {getIcon} from 'Catalyst/utility/getIcon';

  type $$Props = InputButtonProps;

  const inputButtonSize = getContext<'32dp' | '48dp'>('inputButtonSize');

  export let label: InputButtonProps['label'] = '';
  export let leadingIcon: InputButtonProps['leadingIcon'] = '';
  export let size: InputButtonProps['size'] =
    inputButtonSize || inputButtonTvProps.defaultVariants.size;
  export let disabled: boolean = inputButtonTvProps.defaultVariants.disabled;
  export let testId: InputButtonProps['testId'] = '';

  $: inputButtonTvSlots = inputButtonTvProps({size, disabled});
  $: klass = $$restProps.class;
</script>

{#if label}
  <Button
    {...$$restProps}
    class={cn(
      inputButtonTvSlots.base(),
      inputButtonSize ? 'm-[0.25rem]' : '',
      klass
    )}
    on:click
    on:keydown
    on:keyup
    {disabled}
    data-testid={`input-button-${testId || label}`}
  >
    <Icon
      name={getIcon(leadingIcon)}
      class={cn(inputButtonTvSlots.leadingIcon())}
      data-testid={`input-button-${label}-icon`}
    />
    <span
      class={cn(inputButtonTvSlots.label())}
      data-testid={`input-button-${label}-label`}>{label}</span
    >
  </Button>
{/if}
