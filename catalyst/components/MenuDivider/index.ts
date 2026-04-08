import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {default as MenuDivider} from './MenuDivider.svelte';

export const menuDividerTvProps = tv({
  slots: {
    base: `
      my-[--menu-divider-base-my]
      h-[--menu-divider-base-height]
      w-[--menu-divider-base-width]
      bg-[--menu-divider-base-default]
      [&::marker]:content-none
    `,
  },
});

export type MenuItemActionTVProps = VariantProps<typeof menuDividerTvProps>;

export type MenuDividerProps = MenuItemActionTVProps & Class;

export {MenuDivider};
