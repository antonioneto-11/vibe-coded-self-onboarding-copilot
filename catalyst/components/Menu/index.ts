import type {Dropdown as MenuPrimitive} from 'flowbite-svelte';
import type {ComponentProps} from 'svelte';
import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {
  menuSlotsBaseLayout,
  menuSlotsBaseResizingH,
  menuSlotsBaseResizingW,
} from 'Catalyst/tokens/output/menu/menu';
import {default as Menu} from './Menu.svelte';

export const menuTvProps = tv({
  slots: {
    base: `
      ${menuSlotsBaseLayout}
      ${menuSlotsBaseResizingH}
      ${menuSlotsBaseResizingW}
      rounded-[--menu-slots-base-border-radius]
      py-[--menu-slots-base-py]
      [&]:shadow-[--menu-slots-base-box-shadow]
      [&>ul]:p-0
      [&>ul]:shadow-none
      [&_li>*]:outline-none
    `,
  },
  variants: {
    style: {
      actionDropdown: {
        base: `
          [&_li>*]:rounded-[--menu-slots-base-border-radius]
          px-[--menu-variants-style-action-dropdown-px]
          bg-[--menu-variants-style-action-dropdown-base]
        `,
      },
      companyDropdown: {
        base: `
          [&_li>*]:rounded-[--menu-slots-base-border-radius]
          px-[--menu-variants-style-company-dropdown-px]
          bg-[--menu-variants-style-company-dropdown-base]
        `,
      },
      default: {
        base: `
          overflow-hidden
          [&_li>*]:rounded-0
          bg-[--menu-variants-style-default-base]
        `,
      },
    },
  },
  defaultVariants: {
    style: 'default',
  },
});

export type MenuPrimitiveProps = ComponentProps<MenuPrimitive>;

export type MenuTVProps = VariantProps<typeof menuTvProps>;

export type MenuProps = MenuPrimitiveProps &
  MenuTVProps &
  Class & {scrollable?: boolean};

export {Menu};

export const ONE_REM_IN_PX = 16;
