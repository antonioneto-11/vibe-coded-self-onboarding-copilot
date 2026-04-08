<script lang="ts">
  import {DropdownItem} from 'flowbite-svelte';
  import {cn} from 'Catalyst/cn';
  import {Avatar} from 'Catalyst/components/Avatar';
  import {
    menuItemAvatarImageSlotsAvatarRounded,
    menuItemAvatarImageSlotsAvatarSize,
  } from 'Catalyst/tokens/output/menu/menu-item-avatar-image';
  import type {MenuItemAvatarImageProps} from '.';
  import {menuItemAvatarImageTvProps} from '.';

  type $$Props = MenuItemAvatarImageProps;

  export let avatar: MenuItemAvatarImageProps['avatar'] = '';
  export let header: MenuItemAvatarImageProps['header'] = 'Header';
  export let href: MenuItemAvatarImageProps['href'] = '';
  export let label: MenuItemAvatarImageProps['label'] = 'Label';

  const menuItemAvatarImageTvSlots = menuItemAvatarImageTvProps();

  const klass = $$restProps.class;
</script>

<DropdownItem
  class={cn(menuItemAvatarImageTvSlots.base(), klass)}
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
  <Avatar
    rounded={!!JSON.parse(menuItemAvatarImageSlotsAvatarRounded)}
    size={menuItemAvatarImageSlotsAvatarSize}
    src={avatar}
  />
  <div class={menuItemAvatarImageTvSlots.content()}>
    <div class={menuItemAvatarImageTvSlots.header()}>
      <span>{header}</span>
    </div>
    <div class={menuItemAvatarImageTvSlots.label()}>
      <span>{label}</span>
    </div>
  </div>
</DropdownItem>
