import {type VariantProps, tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {
  sidebarGroupTitleSlotsBaseResizingH,
  sidebarGroupTitleSlotsBaseResizingW,
  sidebarGroupTitleSlotsBaseTextOverflow,
  sidebarGroupTitleSlotsLabelResizingH,
  sidebarGroupTitleSlotsLabelResizingW,
  sidebarGroupTitleSlotsLabelTextOverflow,
  sidebarGroupTitleVariantsCollapseTrueBaseResizingW,
} from 'Catalyst/tokens/output/sidebar/sidebar-group-title';
import {default as SidebarGroupTitle} from './SidebarGroupTitle.svelte';

export const sidebarGroupTitleTvProps = tv({
  slots: {
    base: `
      ${sidebarGroupTitleSlotsBaseResizingH}
      ${sidebarGroupTitleSlotsBaseTextOverflow}
      py-[--sidebar-group-title-slots-base-py]
      px-[--sidebar-group-title-slots-base-px]
      inline-flex
    `,
    label: `
      ${sidebarGroupTitleSlotsLabelResizingW}
      ${sidebarGroupTitleSlotsLabelResizingH}
      ${sidebarGroupTitleSlotsLabelTextOverflow}
      [font:--sidebar-group-title-slots-label-typography]
      *:font-[--sidebar-grop-title-slots-label-font-weight]
      text-[--sidebar-group-title-slots-label-on-surface]
      uppercase
    `,
  },
  variants: {
    collapse: {
      false: {
        base: `
          ${sidebarGroupTitleSlotsBaseResizingW}
        `,
      },
      true: {
        base: `
          ${sidebarGroupTitleVariantsCollapseTrueBaseResizingW}
          px-[--sidebar-group-title-variants-collapse-true-base-px]
          w-[--sidebar-group-title-variants-collapse-true-base-width]
        `,
        label: `
          text-[--sidebar-group-title-variants-collapse-true-label-on-surface]
          invisible w-px
        `,
      },
    },
  },
});

export type SidebarGroupTitleTVProps = VariantProps<
  typeof sidebarGroupTitleTvProps
>;

export type SidebarGroupTitleOwnProps = Partial<{
  label: string;
}>;

export type SidebarGroupTitleProps = SidebarGroupTitleTVProps &
  SidebarGroupTitleOwnProps &
  Class;

export {SidebarGroupTitle};
