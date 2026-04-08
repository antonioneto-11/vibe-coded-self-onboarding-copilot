import type {DropdownItem as MenuItemAvatarIconPrimitive} from 'flowbite-svelte';
import type {ComponentProps} from 'svelte';
import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {type IconProps} from 'Catalyst/components/Icon';
import {
  menuItemAvatarIconSlotsBaseLayout,
  menuItemAvatarIconSlotsBaseResizingH,
  menuItemAvatarIconSlotsBaseResizingW,
  menuItemAvatarIconSlotsBaseTextOverflow,
  menuItemAvatarIconSlotsLabelTextOverflow,
} from 'Catalyst/tokens/output/menu/menu-item-avatar-icon';
import {default as MenuItemAvatarIcon} from './MenuItemAvatarIcon.svelte';

export const menuItemAvatarIconTvProps = tv({
  slots: {
    base: `
      ${menuItemAvatarIconSlotsBaseLayout}
      ${menuItemAvatarIconSlotsBaseResizingH}
      ${menuItemAvatarIconSlotsBaseResizingW}
      ${menuItemAvatarIconSlotsBaseTextOverflow}
      items-center
      inline-flex
      w-[--menu-item-avatar-icon-slots-base-width]
      space-x-[--menu-item-avatar-icon-slots-base-item-spacing]
      bg-[--menu-item-avatar-icon-slots-base-default]
      px-[--menu-item-avatar-icon-slots-base-px]
      py-[--menu-item-avatar-icon-slots-base-py]
      hover:bg-[--menu-item-avatar-icon-slots-base-hover]
      focus-visible:bg-[--menu-item-avatar-icon-slots-base-focus]
      active:bg-[--menu-item-avatar-icon-slots-base-active]
    `,
    iconWrapper: `
      rounded-[--menu-item-avatar-icon-slots-icon-wrapper-border-radius]
      bg-[--menu-item-avatar-icon-slots-icon-wrapper-color]
      px-[--menu-item-avatar-icon-slots-icon-wrapper-px]
      py-[--menu-item-avatar-icon-slots-icon-wrapper-py]
      leading-[0]
      text-[--menu-item-avatar-icon-slots-icon-color]
    `,
    label: `
      ${menuItemAvatarIconSlotsLabelTextOverflow}
      w-full
      font-[--menu-item-avatar-icon-slots-label-font-weight]
      text-[--menu-item-avatar-icon-slots-label-color]
      [font:--menu-item-avatar-icon-slots-label-typography]
    `,
    trailingIconWrapper: `
      leading-[0]
      text-[--menu-item-avatar-icon-slots-trailing-icon-color]
    `,
  },
});

export type MenuItemAvatarIconPrimitiveProps =
  ComponentProps<MenuItemAvatarIconPrimitive>;

export type MenuItemAvatarIconTVProps = VariantProps<
  typeof menuItemAvatarIconTvProps
>;

export type MenuItemAvatarIconOwnProps = Partial<{
  icon: IconProps['name'];
  label: string;
  trailingIcon: boolean;
}>;

export type MenuItemAvatarIconProps = Pick<
  MenuItemAvatarIconPrimitiveProps,
  'href'
> &
  MenuItemAvatarIconTVProps &
  MenuItemAvatarIconOwnProps &
  Class;

export {MenuItemAvatarIcon};
