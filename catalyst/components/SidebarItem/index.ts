import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {type IconProps} from 'Catalyst/components/Icon';
import {
  sidebarItemSlotsBaseLayout,
  sidebarItemSlotsBaseResizingH,
  sidebarItemSlotsBaseResizingW,
  sidebarItemSlotsBaseTextOverflow,
  sidebarItemSlotsLabelResizingH,
  sidebarItemSlotsLabelResizingW,
  sidebarItemSlotsLabelTextOverflow,
} from 'Catalyst/tokens/output/sidebar/sidebar-item';
import {default as SidebarItem} from './SidebarItem.svelte';

export const sidebarItemTvProps = tv({
  slots: {
    base: `
      items-center
      ${sidebarItemSlotsBaseLayout}
      ${sidebarItemSlotsBaseResizingW}
      ${sidebarItemSlotsBaseResizingH}
      ${sidebarItemSlotsBaseTextOverflow}
      inline-flex text-left
      px-[--sidebar-item-slots-base-px]
      py-[--sidebar-item-slots-base-py]
      gap-[--sidebar-item-slots-base-item-spacing]
      [font:--sidebar-item-slots-base-typography]
      rounded-[--sidebar-item-slots-base-border-radius]
      focus:outline-none
    `,
    icon: '',
    trailingIcon: '',
    label: `
      ${sidebarItemSlotsLabelResizingW}
      ${sidebarItemSlotsLabelResizingH}
      ${sidebarItemSlotsLabelTextOverflow}
      text-[--sidebar-item-variants-style-default-label-on-surface-default]
    `,
  },
  variants: {
    style: {
      darker: {
        base: `
          hover:bg-[--sidebar-item-variants-style-darker-base-surface-hover]
          active:bg-[--sidebar-item-variants-style-darker-base-surface-active]
        `,
        icon: `
          text-[--sidebar-item-variants-style-darker-leading-icon-on-surface-default]
        `,
        trailingIcon: `
          text-[--sidebar-item-variants-style-darker-trailing-icon-on-surface-default]
        `,
        label: `
          text-[--sidebar-item-variants-style-darker-label-on-surface-default]
        `,
      },
      sticky: {
        base: `
          group
          bg-[--sidebar-item-variants-style-sticky-base-surface-default]
          hover:bg-[--sidebar-item-variants-style-sticky-base-surface-hover]
          active:bg-[--sidebar-item-variants-style-sticky-base-surface-active]
          gap-[--sidebar-item-variants-style-sticky-base-item-spacing]
          pl-[--sidebar-item-variants-style-sticky-base-pl]
        `,
        icon: `
          text-[--sidebar-item-variants-style-sticky-leading-icon-on-surface-default]
          group-hover:text-[--sidebar-item-variants-style-sticky-leading-icon-on-surface-hover]
          group-active:text-[--sidebar-item-variants-style-sticky-leading-icon-on-surface-active]
        `,
        trailingIcon: `
          text-[--sidebar-item-variants-style-sticky-trailing-icon-on-surface-default]
          group-hover:text-[--sidebar-item-variants-style-sticky-trailing-icon-on-surface-hover]
          group-active:text-[--sidebar-item-variants-style-sticky-trailing-icon-on-surface-active]
        `,
        label: `
          ml-0
          text-[--sidebar-item-variants-style-sticky-label-on-surface-default]
          group-hover:text-[--sidebar-item-variants-style-sticky-label-on-surface-hover]
          group-active:text-[--sidebar-item-variants-style-sticky-label-on-surface-active]
        `,
      },
      default: {
        base: `
          hover:bg-[--sidebar-item-variants-style-default-base-surface-hover]
          active:bg-[--sidebar-item-variants-style-default-base-surface-active]
        `,
        icon: `
          text-[--sidebar-item-variants-style-default-leading-icon-on-surface-default]
        `,
        trailingIcon: `
          text-[--sidebar-item-variants-style-default-trailing-icon-on-surface-default]
        `,
        label: `
          text-[--sidebar-item-variants-style-default-label-on-surface-default]
        `,
      },
    },
    selected: {
      false: {},
      true: {},
    },
  },
  compoundVariants: [
    {
      style: 'darker',
      selected: true,
      class: {
        base: `
          bg-[--sidebar-item-variants-style-darker-base-surface-selected]
        `,
      },
    },
    {
      style: 'darker',
      selected: true,
      class: {
        icon: `
          text-[--sidebar-item-variants-style-darker-leading-icon-on-surface-selected]
        `,
        trailingIcon: `
          text-[--sidebar-item-variants-style-darker-trailing-icon-on-surface-selected]
        `,
      },
    },
    {
      style: 'sticky',
      selected: true,
      class: {
        base: `
          bg-[--sidebar-item-variants-style-sticky-base-surface-selected]
        `,
        icon: `
          text-[--sidebar-item-variants-style-sticky-leading-icon-on-surface-selected]
          group-hover:text-[--sidebar-item-variants-style-sticky-leading-icon-on-surface-selected]
          group-active:text-[--sidebar-item-variants-style-sticky-leading-icon-on-surface-selected]
        `,
        trailingIcon: `
          text-[--sidebar-item-variants-style-sticky-trailing-icon-on-surface-selected]
          group-hover:text-[--sidebar-item-variants-style-sticky-trailing-icon-on-surface-selected]
          group-active:text-[--sidebar-item-variants-style-sticky-trailing-icon-on-surface-selected]
        `,
        label: `
          text-[--sidebar-item-variants-style-sticky-label-on-surface-selected]
          group-hover:text-[--sidebar-item-variants-style-sticky-label-on-surface-selected]
          group-active:text-[--sidebar-item-variants-style-sticky-label-on-surface-selected]
        `,
      },
    },
    {
      style: 'default',
      selected: false,
      class: {
        base: `
          bg-[--sidebar-item-variants-style-default-base-surface-default]
        `,
      },
    },
    {
      style: 'default',
      selected: true,
      class: {
        base: `
          bg-[--sidebar-item-variants-style-default-base-surface-selected]
        `,
      },
    },
    {
      style: 'default',
      selected: true,
      class: {
        icon: `
          text-[--sidebar-item-variants-style-default-leading-icon-on-surface-selected]
        `,
        trailingIcon: `
          text-[--sidebar-item-variants-style-default-trailing-icon-on-surface-selected]
        `,
      },
    },
  ],
  defaultVariants: {
    selected: false,
    style: 'default',
  },
});

export type SidebarItemTVProps = VariantProps<typeof sidebarItemTvProps>;

export type SidebarItemOwnProps = Partial<{
  badge: string;
  collapse: boolean;
  href: string;
  icon: IconProps['name'];
  label: string;
  trailingIcon: IconProps['name'];
  hidden?: boolean;
}>;

export type SidebarItemProps = SidebarItemTVProps & SidebarItemOwnProps & Class;

export {SidebarItem};
