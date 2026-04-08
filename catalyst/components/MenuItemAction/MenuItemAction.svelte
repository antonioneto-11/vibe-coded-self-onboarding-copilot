<script lang="ts">
  import {DropdownItem} from 'flowbite-svelte';
  import {cn} from 'Catalyst/cn';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {
    menuItemActionsSlotsLeadingIconDensity,
    menuItemActionsSlotsLeadingIconSize,
  } from 'Catalyst/tokens/output/menu/menu-item-actions';
  import type {MenuItemActionProps} from '.';
  import {menuItemActionTvProps} from '.';

  type $$Props = MenuItemActionProps;

  export let href: MenuItemActionProps['href'] = '';
  export let label: MenuItemActionProps['label'] = 'Label';
  export let leadingIcon: MenuItemActionProps['leadingIcon'] = '';

  const menuItemActionTvSlots = menuItemActionTvProps();

  const klass = $$restProps.class;
</script>

<DropdownItem
  class={cn(menuItemActionTvSlots.base(), klass)}
  {href}
  on:blur
  on:change
  on:click
  on:focus
  on:keydown
  on:keyup
  on:mouseenter
  on:mouseleave
>
  {#if leadingIcon}
    <Icon
      class={menuItemActionTvSlots.icon()}
      density={menuItemActionsSlotsLeadingIconDensity}
      name={leadingIcon}
      size={menuItemActionsSlotsLeadingIconSize}
    />
  {/if}
  <span class={menuItemActionTvSlots.label()}>{label}</span>
</DropdownItem>
