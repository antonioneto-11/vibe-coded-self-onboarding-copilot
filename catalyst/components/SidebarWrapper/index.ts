import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {
  sidebarWrapperBaseLayout,
  sidebarWrapperBaseResizingW,
  sidebarWrapperBaseResizingH,
} from 'Catalyst/tokens/output/sidebar/sidebar-wrapper';
import {default as SidebarWrapper} from './SidebarWrapper.svelte';

export const sidebarWrapperTvProps = tv({
  slots: {
    base: `
      ${sidebarWrapperBaseLayout}
      ${sidebarWrapperBaseResizingW}
      ${sidebarWrapperBaseResizingH}
      px-[--sidebar-wrapper-slots-base-px]
      py-[--sidebar-wrapper-slots-base-py]
      space-y-[--sidebar-wrapper-slots-base-item-spacing]
      overflow-y-auto
      inline-flex
    `,
  },
});

export type SidebarWrapperTVProps = VariantProps<typeof sidebarWrapperTvProps>;

export type SidebarWrapperOwnProps = Partial<{
  collapse: boolean;
}>;

export type SidebarWrapperProps = SidebarWrapperTVProps &
  SidebarWrapperOwnProps &
  Class;

export {SidebarWrapper};
