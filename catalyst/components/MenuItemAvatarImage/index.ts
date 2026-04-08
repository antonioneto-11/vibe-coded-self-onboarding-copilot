import type {DropdownItem as MenuItemAvatarImagePrimitive} from 'flowbite-svelte';
import type {ComponentProps} from 'svelte';
import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import type {AvatarProps} from 'Catalyst/components/Avatar';
import {
  menuItemAvatarImageSlotsBaseLayout,
  menuItemAvatarImageSlotsBaseResizingH,
  menuItemAvatarImageSlotsBaseResizingW,
  menuItemAvatarImageSlotsContentTextOverflow,
} from 'Catalyst/tokens/output/menu/menu-item-avatar-image';
import {default as MenuItemAvatarImage} from './MenuItemAvatarImage.svelte';

export const menuItemAvatarImageTvProps = tv({
  slots: {
    base: `
      ${menuItemAvatarImageSlotsBaseLayout}
      ${menuItemAvatarImageSlotsBaseResizingH}
      ${menuItemAvatarImageSlotsBaseResizingW}
      items-center
      w-[--menu-item-avatar-image-slots-base-width]
      space-x-[--menu-item-avatar-image-slots-base-item-spacing]
      bg-[--menu-item-avatar-image-slots-base-default]
      px-[--menu-item-avatar-image-slots-base-px]
      py-[--menu-item-avatar-image-slots-base-py]
      hover:bg-[--menu-item-avatar-image-slots-base-hover]
      focus-visible:bg-[--menu-item-avatar-image-slots-base-focus]
      active:bg-[--menu-item-avatar-image-slots-base-active]
    `,
    content: `
      ${menuItemAvatarImageSlotsContentTextOverflow}
    `,
    header: `
      ${menuItemAvatarImageSlotsContentTextOverflow}
      text-[--menu-item-avatar-image-slots-header-color]
      [font:--menu-item-avatar-image-slots-header-typography]
      *:font-[--menu-item-avatar-image-slots-header-font-weight]
    `,
    label: `
      ${menuItemAvatarImageSlotsContentTextOverflow}
      text-[--menu-item-avatar-image-slots-label-color]
      [font:--menu-item-avatar-image-slots-label-typography]
      *:font-[--menu-item-avatar-image-slots-label-font-weight]
    `,
  },
});

export type MenuItemAvatarImagePrimitiveProps =
  ComponentProps<MenuItemAvatarImagePrimitive>;

export type MenuItemAvatarImageTVProps = VariantProps<
  typeof menuItemAvatarImageTvProps
>;

export type MenuItemAvatarImageOwnProps = Partial<{
  avatar: AvatarProps['src'];
  header: string;
  label: string;
}>;

export type MenuItemAvatarImageProps = Pick<
  MenuItemAvatarImagePrimitiveProps,
  'href'
> &
  MenuItemAvatarImageTVProps &
  MenuItemAvatarImageOwnProps &
  Class;

export {MenuItemAvatarImage};
