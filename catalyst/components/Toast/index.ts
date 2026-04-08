import Toast from './Toast.svelte';
import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {
  toastSlotsToastLayout,
  toastSlotsToastResizingW,
  toastSlotsToastResizingH,
  toastSlotsTitleResizingW,
  toastSlotsContentResizingW,
  toastSlotsContentResizingH,
  toastSlotsActionsLayout,
  toastSlotsActionsResizingW,
  toastSlotsActionsResizingH,
  toastSlotsMessageResizingW,
} from 'Catalyst/tokens/output/toast';
import type {IconProps} from '../Icon';
import type {ButtonProps} from '../Button';

export const toastTvProps = tv({
  slots: {
    base: `
      max-w-[--toast-slots-toast-max-width]
      ${toastSlotsToastLayout}
      ${toastSlotsToastResizingW}
      ${toastSlotsToastResizingH}
      rounded-[--toast-slots-toast-border-radius]
      shadow-[--toast-slots-toast-box-shadows]
      py-[--toast-variants-message-false-toast-py]
      pl-[--toast-slots-toast-pl]
      pr-[--toast-variants-message-false-toast-pr]
      bg-[--toast-compound-variants-style-tonal-and-semantic-neutral-toast-bg-color]
      flex
      flex-row
      justify-between
      gap-[--toast-slots-container-item-spacing]
    `,
    header: `
      w-full
      flex
      items-center
      py-[--toast-variants-message-false-toast-py]
      gap-[--toast-slots-container-item-spacing]
    `,
    innerWrapper: `
      flex
      justify-between
      w-full
    `,
    icon: `
      text-[--toast-compound-variants-style-tonal-and-semantic-neutral-icon-color]
    `,
    closeIcon: `
      text-[--palettes-neutral-675]
    `,
    title: `
      ${toastSlotsTitleResizingW}
      [font:--toast-slots-title-typography]
      !font-[number:--toast-slot-title-font-weight]
      text-[--toast-compound-variants-style-tonal-and-semantic-neutral-title-color]
    `,
    message: `
      ${toastSlotsContentResizingW}
      ${toastSlotsContentResizingH}
      ${toastSlotsMessageResizingW}
      pr-[--toast-slots-container-pr]
      pl-[1.75rem]
      pb-[--toast-slots-toast-py]
      [font-weight:--toast-slot-message-font-weight]
      !font-[number:--toast-slots-message-typography]
      text-[--toast-compound-variants-style-tonal-and-semantic-neutral-message-color]
    `,
    actions: `
      ${toastSlotsActionsLayout}
      ${toastSlotsActionsResizingW}
      ${toastSlotsActionsResizingH}
      justify-end
      gap-[--toast-slots-actions-item-spacing]
    `,
  },
  variants: {
    style: {
      tonal: '',
      filled: {
        base: 'bg-[--toast-compound-variants-style-filled-and-semantic-neutral-toast-bg-color]',
        icon: 'text-[--toast-compound-variants-style-filled-and-semantic-neutral-icon-color]',
        title:
          'text-[--toast-compound-variants-style-filled-and-semantic-neutral-title-color]',
        message:
          'text-[--toast-compound-variants-style-filled-and-semantic-neutral-message-color]',
      },
    },
    semantic: {
      brand: '',
      info: '',
      error: '',
      warning: '',
      success: '',
      neutral: '',
    },
    hasSlot: {
      false: {
        innerWrapper: `
          flex-row
          items-center
        `,
      },
      true: {
        innerWrapper: `
          flex-col
        `,
        actions: `
          mr-[-2rem]
        `,
      },
    },
  },
  compoundVariants: [
    // Tonal + neutral
    {
      style: 'tonal',
      semantic: 'neutral',
      class: {
        base: 'bg-[--toast-compound-variants-style-tonal-and-semantic-neutral-toast-bg-color]',
        icon: 'text-[--toast-compound-variants-style-tonal-and-semantic-neutral-icon-color]',
        title:
          'text-[--toast-compound-variants-style-tonal-and-semantic-neutral-title-color]',
        message:
          'text-[--toast-compound-variants-style-tonal-and-semantic-neutral-message-color]',
      },
    },
    // Tonal + Info
    {
      style: 'tonal',
      semantic: 'info',
      class: {
        base: 'bg-[--toast-compound-variants-style-tonal-and-semantic-info-toast-bg-color]',
        icon: 'text-[--toast-compound-variants-style-tonal-and-semantic-info-icon-color]',
        title:
          'text-[--toast-compound-variants-style-tonal-and-semantic-info-title-color]',
        message:
          'text-[--toast-compound-variants-style-tonal-and-semantic-info-message-color]',
      },
    },
    // Tonal + Error
    {
      style: 'tonal',
      semantic: 'error',
      class: {
        base: 'bg-[--toast-compound-variants-style-tonal-and-semantic-error-toast-bg-color]',
        icon: 'text-[--toast-compound-variants-style-tonal-and-semantic-error-icon-color]',
        title:
          'text-[--toast-compound-variants-style-tonal-and-semantic-error-title-color]',
        message:
          'text-[--toast-compound-variants-style-tonal-and-semantic-error-message-color]',
      },
    },
    // Tonal + Warning
    {
      style: 'tonal',
      semantic: 'warning',
      class: {
        base: 'bg-[--toast-compound-variants-style-tonal-and-semantic-warning-toast-bg-color]',
        icon: 'text-[--toast-compound-variants-style-tonal-and-semantic-warning-icon-color]',
        title:
          'text-[--toast-compound-variants-style-tonal-and-semantic-warning-title-color]',
        message:
          'text-[--toast-compound-variants-style-tonal-and-semantic-warning-message-color]',
      },
    },
    // Tonal + Success
    {
      style: 'tonal',
      semantic: 'success',
      class: {
        base: 'bg-[--toast-compound-variants-style-tonal-and-semantic-success-toast-bg-color]',
        icon: 'text-[--toast-compound-variants-style-tonal-and-semantic-success-icon-color]',
        title:
          'text-[--toast-compound-variants-style-tonal-and-semantic-success-title-color]',
        message:
          'text-[--toast-compound-variants-style-tonal-and-semantic-success-message-color]',
      },
    },
    // Tonal + Brand
    {
      style: 'tonal',
      semantic: 'brand',
      class: {
        base: 'bg-[--toast-compound-variants-style-tonal-and-semantic-brand-toast-bg-color]',
        icon: 'text-[--toast-compound-variants-style-tonal-and-semantic-brand-icon-color]',
        title:
          'text-[--toast-compound-variants-style-tonal-and-semantic-brand-title-color]',
        message:
          'text-[--toast-compound-variants-style-tonal-and-semantic-brand-message-color]',
      },
    },
    // Filled + Neutral
    {
      style: 'filled',
      semantic: 'neutral',
      class: {
        base: 'bg-[--toast-compound-variants-style-filled-and-semantic-neutral-toast-bg-color]',
        icon: 'text-[--toast-compound-variants-style-filled-and-semantic-neutral-icon-color]',
        title:
          'text-[--toast-compound-variants-style-filled-and-semantic-neutral-title-color]',
        message:
          'text-[--toast-compound-variants-style-filled-and-semantic-neutral-message-color]',
      },
    },
    // Filled + Info
    {
      style: 'filled',
      semantic: 'info',
      class: {
        base: 'bg-[--toast-compound-variants-style-filled-and-semantic-info-toast-bg-color]',
        icon: 'text-[--toast-compound-variants-style-filled-and-semantic-info-icon-color]',
        title:
          'text-[--toast-compound-variants-style-filled-and-semantic-info-title-color]',
        message:
          'text-[--toast-compound-variants-style-filled-and-semantic-info-message-color]',
      },
    },
    // Filled + Error
    {
      style: 'filled',
      semantic: 'error',
      class: {
        base: 'bg-[--toast-compound-variants-style-filled-and-semantic-error-toast-bg-color]',
        icon: 'text-[--toast-compound-variants-style-filled-and-semantic-error-icon-color]',
        title:
          'text-[--toast-compound-variants-style-filled-and-semantic-error-title-color]',
        message:
          'text-[--toast-compound-variants-style-filled-and-semantic-error-message-color]',
      },
    },
    // Filled + Warning
    {
      style: 'filled',
      semantic: 'warning',
      class: {
        base: 'bg-[--toast-compound-variants-style-filled-and-semantic-warning-toast-bg-color]',
        icon: 'text-[--toast-compound-variants-style-filled-and-semantic-warning-icon-color]',
        title:
          'text-[--toast-compound-variants-style-filled-and-semantic-warning-title-color]',
        message:
          'text-[--toast-compound-variants-style-filled-and-semantic-warning-message-color]',
      },
    },
    // Filled + Success
    {
      style: 'filled',
      semantic: 'success',
      class: {
        base: 'bg-[--toast-compound-variants-style-filled-and-semantic-success-toast-bg-color]',
        icon: 'text-[--toast-compound-variants-style-filled-and-semantic-success-icon-color]',
        title:
          'text-[--toast-compound-variants-style-filled-and-semantic-success-title-color]',
        message:
          'text-[--toast-compound-variants-style-filled-and-semantic-success-message-color]',
      },
    },
    // Filled + Brand
    {
      style: 'filled',
      semantic: 'brand',
      class: {
        base: 'bg-[--toast-compound-variants-style-filled-and-semantic-brand-toast-bg-color]',
        icon: 'text-[--toast-compound-variants-style-filled-and-semantic-brand-icon-color]',
        title:
          'text-[--toast-compound-variants-style-filled-and-semantic-brand-title-color]',
        message:
          'text-[--toast-compound-variants-style-filled-and-semantic-brand-message-color]',
      },
    },
  ],
  defaultVariants: {
    style: 'tonal',
    semantic: 'neutral',
    hasSlot: false,
  },
});

export type ToastProps = {
  title: string;
  leadingIcon?: IconProps['name'];
  enableClose?: boolean;
  style?: VariantProps<typeof toastTvProps>['style'];
  semantic?: VariantProps<typeof toastTvProps>['semantic'];
  primaryActionLabel?: ButtonProps['label'];
  secondaryActionLabel?: ButtonProps['label'];
};

export {Toast};
