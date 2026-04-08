import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {
  sidebarGroupSlotsBaseLayout,
  sidebarGroupSlotsBaseResizingW,
  sidebarGroupSlotsBaseResizingH,
} from 'Catalyst/tokens/output/sidebar/sidebar-group';
import {default as SidebarGroup} from './SidebarGroup.svelte';

export const sidebarGroupTvProps = tv({
  slots: {
    base: `
      ${sidebarGroupSlotsBaseLayout}
      ${sidebarGroupSlotsBaseResizingW}
      ${sidebarGroupSlotsBaseResizingH}
      inline-flex
    `,
  },
});

export type SidebarGroupTVProps = VariantProps<typeof sidebarGroupTvProps>;

export type SidebarGroupOwnProps = Partial<{
  collapse: boolean;
  label: string;
}>;

export type SidebarGroupProps = SidebarGroupTVProps &
  SidebarGroupOwnProps &
  Class;

export {SidebarGroup};
