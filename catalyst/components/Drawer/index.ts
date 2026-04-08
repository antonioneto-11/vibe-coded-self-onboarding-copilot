import type {Drawer as DrawerPrimitive} from 'flowbite-svelte';
import {type ComponentProps} from 'svelte';
import {type VariantProps, tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {
  drawerHeaderDefaultSlotsHeaderContentLayout,
  drawerHeaderDefaultSlotsBaseResizingW,
  drawerHeaderDefaultSlotsBaseResizingHHug,
} from 'Catalyst/tokens/output/drawer/drawer-header-default';
import {default as Drawer} from './Drawer.svelte';

export const drawerTvProps = tv({
  slots: {
    backdrop: `
      [&_[role=presentation]]:left-0 [&_[role=presentation]]:z-[1050]
      [&_[role=presentation]]:backdrop-blur-[--drawer-slots-backdrop-backdrop-filter-blur]
      [&_[role=presentation]]:bg-[--drawer-slots-backdrop-bg-color]
      focus-visible:outline-none
    `,
    dialog: `
      fixed shadow-[--drawer-slots-drawer-box-shadow] z-[1060]
      flex flex-col bg-white dark:bg-gray-800
      p-0
      overflow-y-hidden
    `,
    header: `
      ${drawerHeaderDefaultSlotsHeaderContentLayout}
      ${drawerHeaderDefaultSlotsBaseResizingW}
      ${drawerHeaderDefaultSlotsBaseResizingHHug}
      items-center
      pl-[--drawer-header-default-slots-header-content-pl]
      pr-[--drawer-header-default-slots-header-content-pr]
      py-[--drawer-header-default-slots-header-content-py]
      border-b-[length:--drawer-header-default-slots-divider-height] border-b-[--drawer-header-default-slots-divider-bg-color]
    `,
    body: `
      overflow-y-auto
      grow
    `,
  },
  variants: {
    placement: {
      bottom: {
        dialog: `
          left-[--drawer-slots-drawer-wrapper-px] right-[--drawer-slots-drawer-wrapper-px]
          bottom-0
          top-[--drawer-slots-drawer-wrapper-pt]
          max-w-[--drawer-slots-drawer-max-width]
          rounded-t-[--drawer-slots-drawer-border-radius-top]
          rounded-b-none
        `,
        header: `
          rounded-t-[--drawer-slots-drawer-border-radius-top]
        `,
      },
      'bottom-full': {
        dialog: `
          left-0 right-0
          bottom-0
          h-auto
          max-h-[calc(100%-var(--drawer-slots-drawer-wrapper-pt))]
          max-w-none
          rounded-t-[--drawer-slots-drawer-border-radius-top]
          rounded-b-none
        `,
        header: `
          rounded-t-[--drawer-slots-drawer-border-radius-top]
        `,
      },
      right: {
        dialog: `
          bottom-0 left-0 right-0 w-full
          top-[--drawer-slots-drawer-wrapper-pt]
          rounded-t-[--drawer-slots-drawer-border-radius-top] rounded-b-none

          md:top-0 md:right-0 md:left-auto md:bottom-auto
          md:h-full
          md:w-fit md:min-w-[31.875rem] md:max-w-[50rem]
          md:max-h-none
          md:rounded-l-[--drawer-slots-drawer-border-radius-top] md:rounded-r-none
        `,
      },
    },
  },
  defaultVariants: {
    placement: 'bottom',
  },
});

export type DrawerPrimitiveProps = Pick<
  ComponentProps<DrawerPrimitive>,
  'hidden' | 'backdrop'
>;

export type DrawerTvProps = VariantProps<typeof drawerTvProps>;

export type DrawerOwnProps = {
  placement?: 'bottom' | 'bottom-full' | 'right';
  outsideClose?: boolean;
  closeButton?: boolean;
};

export type DrawerProps = DrawerPrimitiveProps &
  DrawerTvProps &
  DrawerOwnProps &
  Class;

export {Drawer};
