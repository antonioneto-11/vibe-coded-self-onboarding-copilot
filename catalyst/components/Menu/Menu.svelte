<script lang="ts">
  import {Dropdown} from 'flowbite-svelte';
  import {cn} from 'Catalyst/cn';
  import {menuSlotsBaseOffset} from 'Catalyst/tokens/output/menu/menu';
  import type {MenuProps} from '.';
  import {ONE_REM_IN_PX, menuTvProps} from '.';

  type $$Props = MenuProps;

  export let placement: MenuProps['placement'] = 'bottom-start';
  export let style: MenuProps['style'] = menuTvProps.defaultVariants.style;
  export let open: MenuProps['open'] = false;
  export let trigger: MenuProps['trigger'] = 'click';
  export let scrollable: MenuProps['scrollable'] = false;

  const menuTvSlots = menuTvProps({style});

  const klass = $$restProps.class;
</script>

<Dropdown
  class={cn(
    menuTvSlots.base(),
    scrollable && 'max-h-72 !overflow-y-auto',
    klass
  )}
  bind:open
  offset={parseFloat(menuSlotsBaseOffset) * ONE_REM_IN_PX}
  {placement}
  {trigger}
  data-testid="menu-base"
  on:show
>
  <slot />
</Dropdown>
