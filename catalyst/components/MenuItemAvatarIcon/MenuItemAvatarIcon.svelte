<script lang="ts">
  import {DropdownItem} from 'flowbite-svelte';
  import {cn} from 'Catalyst/cn';
  import {Icon} from 'Catalyst/components/Icon';
  import {
    menuItemAvatarIconSlotsTrailingIconDensity,
    menuItemAvatarIconSlotsTrailingIconSize,
    menuItemAvatarIconSlotsTrailingIconGlyph,
    menuItemAvatarIconSlotsIconSize,
    menuItemAvatarIconSlotsIconDensity,
  } from 'Catalyst/tokens/output/menu/menu-item-avatar-icon';
  import type {MenuItemAvatarIconProps} from '.';
  import {menuItemAvatarIconTvProps} from '.';

  type $$Props = MenuItemAvatarIconProps;

  export let href: MenuItemAvatarIconProps['href'] = '';
  export let icon: MenuItemAvatarIconProps['icon'] = 'local_fire_department';
  export let label: MenuItemAvatarIconProps['label'] = 'Label';
  export let trailingIcon: MenuItemAvatarIconProps['trailingIcon'] = false;

  const menuItemAvatarIconTvSlots = menuItemAvatarIconTvProps();

  const klass = $$restProps.class;
</script>

<DropdownItem
  class={cn(
    menuItemAvatarIconTvSlots.base(),
    klass,
    trailingIcon &&
      'pr-[--menu-item-avatar-icon-variants-trailing-icon-true-base-pr]'
  )}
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
  <div class={menuItemAvatarIconTvSlots.iconWrapper()}>
    <Icon
      density={menuItemAvatarIconSlotsIconDensity}
      name={icon}
      size={menuItemAvatarIconSlotsIconSize}
    />
  </div>
  <div class={menuItemAvatarIconTvSlots.label()}>
    <span>
      {label}
    </span>
  </div>
  {#if trailingIcon}
    <div class={menuItemAvatarIconTvSlots.trailingIconWrapper()}>
      <Icon
        density={menuItemAvatarIconSlotsTrailingIconDensity}
        name={menuItemAvatarIconSlotsTrailingIconGlyph}
        size={menuItemAvatarIconSlotsTrailingIconSize}
      />
    </div>
  {/if}
</DropdownItem>
