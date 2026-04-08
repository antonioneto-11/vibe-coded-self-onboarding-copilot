<script lang="ts">
  import {SelectInput} from '../SelectInput';
  import {melt} from '@melt-ui/svelte';
  import {Icon} from '../Icon';
  import {chipSelectTvProps, type ChipSelectProps} from '.';

  export let options: ChipSelectProps['options'] = [];
  export let value: ChipSelectProps['value'] = options[0];
  export let disabled: ChipSelectProps['disabled'] = false;

  $: chipSelectTvSlots = chipSelectTvProps({
    disabled,
  });
</script>

<SelectInput {options} bind:value on:select sameWidth={false} {disabled}>
  <svelte:fragment slot="trigger" let:triggerProps let:open>
    <button use:melt={triggerProps} class={chipSelectTvSlots.trigger()}>
      {value?.label}
      <Icon name={open ? 'expand_less' : 'expand_more'} size="16dp" />
    </button>
  </svelte:fragment>
</SelectInput>
