import {type Modal as ModalPrimitive} from 'flowbite-svelte';
import {type ComponentProps} from 'svelte';
import {type VariantProps, tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {
  modalSlotsHeaderContentLayout,
  modalSlotsHeaderContentResizingW,
  modalSlotsHeaderResizingH,
  modalSlotsTitleResizingW,
  modalSlotsTitleTextOverflow,
} from 'Catalyst/tokens/output/modal/modal';
import {modalFooterDefaultSlotsContentLayout} from 'Catalyst/tokens/output/modal/modal-footer-default';
import {default as Modal} from './Modal.svelte';

export const modalTvProps = tv({
  slots: {
    base: `
      divide-y-[--modal-slots-divider-height]
      divide-[--modal-slots-divider-bg-color]
    `,
    backdrop: `
      bg-[--modal-slots-backdrop-surface]
      backdrop-blur-[--modal-slots-backdrop-backdrop-filter-blur]
      fixed inset-0 z-40 opacity-50
    `,
    header: `
      ${modalSlotsHeaderContentLayout}
      ${modalSlotsHeaderContentResizingW}
      ${modalSlotsHeaderResizingH}
      ${modalSlotsHeaderContentResizingW}
      pr-[--modal-slots-header-content-pr]
      pl-[--modal-slots-header-content-pl]
      py-[--modal-slots-header-content-py]
      bg-[--modal-slots-dialog-surface]
      items-center
      justify-between
      !rounded-t-[--modal-slots-dialog-border-radius]
      [&>[aria-label]]:hidden
      flex-wrap
    `,
    dialog: `
      fixed top-0 left-0 right-0 bottom-0 z-50 p-4 flex
      *:bg-[--modal-slots-dialog-surface]
      *:!rounded-[--modal-slots-dialog-border-radius]
      *:shadow-[--modal-slots-dialog-box-shadow]
      *:*:!rounded-[--modal-slots-dialog-border-radius]
      *:max-h-[--modal-slots-dialog-max-height]
    `,
    title: `
      ${modalSlotsTitleResizingW}
      ${modalSlotsTitleTextOverflow}
      text-[--modal-slots-title-color]
      [font:--modal-slots-title-typography]
      *:font-[--modal-slots-title-font-weight]
    `,
    footer: `
      ${modalFooterDefaultSlotsContentLayout}
      border-t
      border-t-[--modal-slots-divider-bg-color]
      space-x-[--modal-footer-default-slots-content-item-spacing]
      py-[--modal-footer-default-slots-content-py]
      px-[--modal-footer-default-slots-content-px]
      justify-end
    `,
  },
  variants: {
    size: {
      compact: {
        dialog: `
          *:max-w-fit
        `,
      },
      xs: {
        dialog: `
          *:max-w-[--modal-variants-size-xs-dialog-max-width]
        `,
      },
      sm: {
        dialog: `
          *:max-w-[--modal-variants-size-sm-dialog-max-width]
        `,
      },
      md: {
        dialog: `
          *:max-w-[--modal-variants-size-md-dialog-max-width]
        `,
      },
      lg: {
        dialog: `
          *:max-w-[--modal-variants-size-lg-dialog-max-width]
        `,
      },
      xl: {
        dialog: `
          *:max-w-[--modal-variants-size-xl-dialog-max-width]
        `,
      },
      '2xl': {
        dialog: `
          *:max-w-[--modal-variants-size-2xl-dialog-max-width]
        `,
      },
      full: {
        dialog: `
          *:max-w-[--modal-variants-size-full-dialog-max-width]
        `,
      },
    },
    overflow: {
      visible: {
        dialog: `
          *:overflow-visible
        `,
      },
      hidden: {
        dialog: `
          *:overflow-hidden
        `,
      },
    },
  },
  defaultVariants: {
    size: 'md',
    overflow: 'hidden',
  },
});

export type ModalOwnProps = {
  open: ComponentProps<ModalPrimitive>['open'];
};

export type ModalTvProps = VariantProps<typeof modalTvProps>;

export type ModalProps = ModalTvProps & ModalOwnProps & Class;

export {Modal};
