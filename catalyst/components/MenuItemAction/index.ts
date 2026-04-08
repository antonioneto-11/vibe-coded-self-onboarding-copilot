import type {DropdownItem as MenuItemActionPrimitive} from 'flowbite-svelte';
import type {ComponentProps} from 'svelte';
import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {type IconProps} from 'Catalyst/components/Icon';
import {
  menuItemActionsSlotsBaseLayout,
  menuItemActionsSlotsBaseResizingH,
  menuItemActionsSlotsBaseResizingW,
  menuItemActionsSlotsBaseTextOverflow,
} from 'Catalyst/tokens/output/menu/menu-item-actions';
import {default as MenuItemAction} from './MenuItemAction.svelte';

export const menuItemActionTvProps = tv({
  slots: {
    base: `
      ${menuItemActionsSlotsBaseLayout}
      ${menuItemActionsSlotsBaseResizingH}
      ${menuItemActionsSlotsBaseResizingW}
      ${menuItemActionsSlotsBaseTextOverflow}
      w-[--menu-item-actions-slots-base-width]
      space-x-[--menu-item-actions-slots-base-item-spacing]
      bg-[--menu-item-actions-slots-base-default]
      px-[--menu-item-actions-slots-base-px]
      py-[--menu-item-actions-slots-base-py]
      [font:--menu-item-actions-slots-label-typography]
      *:text-[--menu-item-actions-slots-label-color]
      hover:bg-[--menu-item-actions-slots-base-hover]
      focus-visible:bg-[--menu-item-actions-slots-base-focus]
      active:bg-[--menu-item-actions-slots-base-active]
    `,
    icon: `
      text-[--menu-item-actions-slots-leading-icon-color]
    `,
    label: `
      truncate
      font-[--menu-item-actions-slots-label-font-weight]
    `,
  },
});

export type MenuItemActionPrimitiveProps =
  ComponentProps<MenuItemActionPrimitive>;

export type MenuItemActionTVProps = VariantProps<typeof menuItemActionTvProps>;

export type MenuItemActionOwnProps = Partial<{
  label: string;
  leadingIcon: IconProps['name'];
}>;

export type MenuItemActionProps = Pick<MenuItemActionPrimitiveProps, 'href'> &
  MenuItemActionTVProps &
  MenuItemActionOwnProps &
  Class;

export {MenuItemAction};
