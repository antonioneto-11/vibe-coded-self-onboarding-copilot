<script lang="ts">
  import {DropdownItem} from 'flowbite-svelte';
  import {cn} from 'Catalyst/cn';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {
    menuItemDefaultSlotsLeadingIconDensity,
    menuItemDefaultSlotsLeadingIconSize,
    menuItemDefaultSlotsTrailingIconDensity,
    menuItemDefaultSlotsTrailingIconSize,
  } from 'Catalyst/tokens/output/menu/menu-item-default';
  import type {MenuItemDefaultProps} from '.';
  import {menuItemDefaultTvProps} from '.';

  type $$Props = MenuItemDefaultProps;

  export let href: MenuItemDefaultProps['href'] = '';
  export let label: MenuItemDefaultProps['label'] = 'Label';
  export let leadingIcon: MenuItemDefaultProps['leadingIcon'] = '';
  export let trailingIcon: MenuItemDefaultProps['trailingIcon'] = '';

  const menuItemDefaultTvSlots = menuItemDefaultTvProps();

  const klass = $$restProps.class;

  $: justifyBetween = trailingIcon || $$slots.trailing ? 'justify-between' : '';
</script>

<DropdownItem
  class={cn(menuItemDefaultTvSlots.base(), klass, justifyBetween)}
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
      class={menuItemDefaultTvSlots.icon()}
      density={menuItemDefaultSlotsLeadingIconDensity}
      name={leadingIcon}
      size={menuItemDefaultSlotsLeadingIconSize}
    />
  {/if}
  <span class={menuItemDefaultTvSlots.label()}>
    <span data-testid={`menu-label-${label}`}>{label}</span>
  </span>
  <slot name="trailing" />
  {#if trailingIcon}
    <Icon
      class={cn(menuItemDefaultTvSlots.icon(), 'justify-end flex-grow')}
      density={menuItemDefaultSlotsTrailingIconDensity}
      name={trailingIcon}
      size={menuItemDefaultSlotsTrailingIconSize}
    />
  {/if}
</DropdownItem>
