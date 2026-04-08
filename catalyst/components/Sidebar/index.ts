import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {
  sidebarSlotsBaseResizingW,
  sidebarSlotsBaseResizingH,
} from 'Catalyst/tokens/output/sidebar/sidebar';
import {default as Sidebar} from './Sidebar.svelte';

export const sidebarTvProps = tv({
  slots: {
    base: `
      ${sidebarSlotsBaseResizingW}
      ${sidebarSlotsBaseResizingH}
      inline-flex
    `,
  },
  variants: {
    style: {
      sticky: {
        base: `
          sticky
          bottom-0
          right-0
          top-0
        `,
      },
      darker: {},
      default: {},
    },
  },
  defaultVariants: {
    style: 'default',
  },
});

export type SidebarTVProps = VariantProps<typeof sidebarTvProps>;

export type SidebarOwnProps = Partial<{
  collapse: boolean;
  style: 'sticky' | 'darker' | 'default';
}>;

export type SidebarProps = SidebarTVProps & SidebarOwnProps & Class;

export {Sidebar};
