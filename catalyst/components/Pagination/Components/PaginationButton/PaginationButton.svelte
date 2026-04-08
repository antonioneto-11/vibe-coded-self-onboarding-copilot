<script lang="ts">
  import {Button} from 'flowbite-svelte';
  import {cn} from 'Catalyst/cn';
  import {type PaginationButtonProps, paginationButtonTvProps} from '.';

  type $$Props = PaginationButtonProps;

  export let selected: PaginationButtonProps['selected'] = false;
  export let disabled: PaginationButtonProps['disabled'] = false;
  export let type: PaginationButtonProps['type'] = 'default';

  $: paginationButtonTvSlots = paginationButtonTvProps({
    selected,
    disabled,
    type,
  });
</script>

<Button
  class={cn(paginationButtonTvSlots.base())}
  color="light"
  size="xs"
  {disabled}
  on:click
  data-testid={`pagination-button-${type}`}
>
  <slot />
</Button>
