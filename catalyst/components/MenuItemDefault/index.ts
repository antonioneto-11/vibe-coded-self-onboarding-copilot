import type {DropdownItem as MenuItemDefaultPrimitive} from 'flowbite-svelte';
import type {ComponentProps} from 'svelte';
import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {type IconProps} from 'Catalyst/components/Icon';
import {menuItemDefaultSlotsBaseLayout} from 'Catalyst/tokens/output/menu/menu-item-default';
import {default as MenuItemDefault} from './MenuItemDefault.svelte';

export const menuItemDefaultTvProps = tv({
  slots: {
    base: `
      ${menuItemDefaultSlotsBaseLayout}
      inline-flex
      items-center
      w-[--menu-item-default-slots-base-width]
      space-x-[--menu-item-default-slots-base-item-spacing]
      bg-[--menu-item-default-slots-base-default]
      px-[--menu-item-default-slots-base-px]
      py-[--menu-item-default-slots-base-py]
      [font:--menu-item-default-slots-label-typography]
      hover:bg-[--menu-item-default-slots-base-hover]
      focus-visible:bg-[--menu-item-default-slots-base-focus]
      active:bg-[--menu-item-default-slots-base-active]
    `,
    icon: `
      text-[--menu-item-default-slots-leading-icon-color]
    `,
    label: `
      truncate
      text-[--menu-item-default-slots-label-color]
      *:font-[--menu-item-default-slots-label-font-weight]
    `,
  },
});

export type MenuItemDefaultPrimitiveProps =
  ComponentProps<MenuItemDefaultPrimitive>;

export type MenuItemDefaultTVProps = VariantProps<
  typeof menuItemDefaultTvProps
>;

export type MenuItemDefaultOwnProps = Partial<{
  label: string;
  leadingIcon: IconProps['name'];
  trailingIcon: IconProps['name'];
}>;

export type MenuItemDefaultProps = Pick<MenuItemDefaultPrimitiveProps, 'href'> &
  MenuItemDefaultTVProps &
  MenuItemDefaultOwnProps &
  Class;

export {MenuItemDefault};
