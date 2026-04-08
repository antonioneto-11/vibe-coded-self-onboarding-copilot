<script lang="ts">
  import {ButtonGroup, RadioButton} from 'flowbite-svelte';
  import {cn} from 'Catalyst/cn';
  import {type ToggleSelectProps, toggleSelectTvProps} from '.';

  import {getContext} from 'svelte';
  import type {CatalystConfig} from 'Catalyst/components/ThemeContext';
  import type {Writable} from 'svelte/store';

  type $$Props = ToggleSelectProps;

  const catalystConfig = getContext<Writable<CatalystConfig>>('catalystConfig');

  export let name: ToggleSelectProps['name'];
  export let options: ToggleSelectProps['options'] = [];
  export let value: ToggleSelectProps['value'] = '';
  export let size: ToggleSelectProps['size'] =
    $catalystConfig?.defaultVariants?.size ||
    toggleSelectTvProps.defaultVariants.size;

  $: toggleSelectTvSlots = toggleSelectTvProps({size});

  $: klass = $$restProps.class;
</script>

<ButtonGroup {...$$restProps} class={cn(toggleSelectTvSlots.base(), klass)}>
  {#each options as option}
    {@const selected = option.value === value}
    {@const testId = $$restProps['data-testid']
      ? `${$$restProps['data-testid']}-${option.label}`
      : ''}
    <RadioButton
      bind:group={value}
      {name}
      class={cn(
        toggleSelectTvSlots.option(),
        selected &&
          '!bg-[--toggle-variants-state-selected-base-bg-color] !text-[--toggle-variants-state-selected-label-color]'
      )}
      color="light"
      size="xs"
      value={option.value}
      data-testid={testId}
      on:blur
      on:change
      on:click
      on:focus
      on:keydown
      on:keypress
      on:keyup
      on:mouseenter
      on:mouseleave
      on:mouseover
      on:paste
    >
      <span>
        {option.label}
      </span>
    </RadioButton>
  {/each}
</ButtonGroup>
