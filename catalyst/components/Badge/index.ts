import type {Class} from 'Catalyst/class';
import {type IconProps} from 'Catalyst/components/Icon';
import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {default as Badge} from './Badge.svelte';

export enum BadgeColor {
  BRAND = 'brand',
  ERROR = 'error',
  INFO = 'info',
  NEUTRAL = 'neutral',
  SUCCESS = 'success',
  WARNING = 'warning',
}

export const badgeTvProps = tv({
  slots: {
    base: `
      rounded-[--badge-slots-base-border-radius]
    `,
    leadingEmoji: '',
    leadingIcon: '',
    label: `
      !font-[number:--badge-slots-label-font-weight]
    `,
    closeIcon: '',
    ping: 'absolute flex',
    pingIndicatorOutline:
      'animate-ping absolute inline-flex h-full w-full rounded-full opacity-75',
    pingIndicator: 'relative inline-flex rounded-full h-full w-full',
  },
  variants: {
    semantic: {
      brand: {
        base: `
          bg-[--badge-variants-semantic-brand-base-bg-color]
        `,
        leadingIcon: `
          text-[--badge-variants-semantic-brand-leading-icon-color]
        `,
        label: `
          text-[--badge-variants-semantic-brand-label-color]
        `,
        closeIcon: `
          text-[--badge-variants-semantic-brand-close-icon-color]
        `,
        pingIndicatorOutline: 'bg-[--palettes-brand-color-400]',
        pingIndicator: 'bg-[--palettes-brand-color-500]',
      },
      error: {
        base: `
          bg-[--badge-variants-semantic-error-base-bg-color]
        `,
        leadingIcon: `
          text-[--badge-variants-semantic-error-leading-icon-color]
        `,
        label: `
          text-[--badge-variants-semantic-error-label-color]
        `,
        closeIcon: `
          text-[--badge-variants-semantic-error-close-icon-color]
        `,
        pingIndicatorOutline: 'bg-[--palettes-error-400]',
        pingIndicator: 'bg-[--palettes-error-500]',
      },
      info: {
        base: `
          bg-[--badge-variants-semantic-info-base-bg-color]
        `,
        leadingIcon: `
          text-[--badge-variants-semantic-info-leading-icon-color]
        `,
        label: `
          text-[--badge-variants-semantic-info-label-color]
        `,
        closeIcon: `
          text-[--badge-variants-semantic-info-close-icon-color]
        `,
        pingIndicatorOutline: 'bg-[--palettes-info-400]',
        pingIndicator: 'bg-[--palettes-info-500]',
      },
      neutral: {
        base: `
          bg-[--badge-variants-semantic-neutral-base-bg-color]
        `,
        leadingIcon: `
          text-[--badge-variants-semantic-neutral-leading-icon-color]
        `,
        label: `
          text-[--badge-variants-semantic-neutral-label-color]
        `,
        closeIcon: `
          text-[--badge-variants-semantic-neutral-close-icon-color]
        `,
        pingIndicatorOutline: 'bg-[--palettes-neutral-400]',
        pingIndicator: 'bg-[--palettes-neutral-500]',
      },
      success: {
        base: `
          bg-[--badge-variants-semantic-success-base-bg-color]
        `,
        leadingIcon: `
          text-[--badge-variants-semantic-success-leading-icon-color]
        `,
        label: `
          text-[--badge-variants-semantic-success-label-color]
        `,
        closeIcon: `
          text-[--badge-variants-semantic-success-close-icon-color]
        `,
        pingIndicatorOutline: 'bg-[--palettes-success-400]',
        pingIndicator: 'bg-[--palettes-success-500]',
      },
      warning: {
        base: `
          bg-[--badge-variants-semantic-warning-base-bg-color]
        `,
        leadingIcon: `
          text-[--badge-variants-semantic-warning-leading-icon-color]
        `,
        label: `
          text-[--badge-variants-semantic-warning-label-color]
        `,
        closeIcon: `
          text-[--badge-variants-semantic-warning-close-icon-color]
        `,
        pingIndicatorOutline: 'bg-[--palettes-warning-400]',
        pingIndicator: 'bg-[--palettes-warning-500]',
      },
    },
    size: {
      '20dp': {
        base: `
          space-x-[--badge-variants-size-20dp-base-item-spacing]
          px-[--badge-variants-size-20dp-base-px]
          h-[--badge-variants-size-20dp-base-height]
        `,
        label: `
          [font:--badge-variants-size-20dp-label-typography]
        `,
        leadingEmoji: `
          [font:--badge-variants-size-20dp-leading-emoji-typography]
        `,
        ping: `
          -top-[2px] -right-[2px] h-1.5 w-1.5
        `,
      },
      '24dp': {
        base: `
          space-x-[--badge-variants-size-24dp-base-item-spacing]
          px-[--badge-variants-size-24dp-base-px]
          h-[--badge-variants-size-24dp-base-height]
        `,
        label: `
          [font:--badge-variants-size-24dp-label-typography]
        `,
        leadingEmoji: `
          [font:--badge-variants-size-24dp-leading-emoji-typography]
        `,
        ping: `
          -top-[2px] -right-[2px] h-2 w-2
        `,
      },
      '32dp': {
        base: `
          space-x-[--badge-variants-size-32dp-base-item-spacing]
          px-[--badge-variants-size-32dp-base-px]
          h-[--badge-variants-size-32dp-base-height]
        `,
        label: `
          [font:--badge-variants-size-32dp-label-typography]
        `,
        leadingEmoji: `
          [font:--badge-variants-size-32dp-leading-emoji-typography]
        `,
        ping: `
          -top-[2px] -right-[2px] h-2.5 w-2.5
        `,
      },
      '40dp': {
        base: `
          space-x-[--badge-variants-size-40dp-base-item-spacing]
          px-[--badge-variants-size-40dp-base-px]
          h-[--badge-variants-size-40dp-base-height]
        `,
        label: `
          [font:--badge-variants-size-40dp-label-typography]
        `,
        leadingEmoji: `
          [font:--badge-variants-size-40dp-leading-emoji-typography]
        `,
        ping: `
          -top-[3px] -right-[3px] h-3 w-3
        `,
      },
    },
  },
  defaultVariants: {
    semantic: 'brand',
    size: '24dp',
  },
});

export type BadgeTVProps = VariantProps<typeof badgeTvProps>;

export type BadgeOwnProps = Partial<{
  leadingIcon: boolean;
  label: string;
  onClose: (e?: MouseEvent) => void;
  leadingEmojiGlyph: string;
  customLeadingIconGlyph: IconProps['name'];
  trailingIcon: boolean;
  ping: boolean;
  leadingIconProps: IconProps;
}>;

export type BadgeProps = Omit<BadgeTVProps, 'size'> &
  BadgeOwnProps &
  Class & {
    size?:
      | VariantProps<typeof badgeTvProps>['size']
      | 'xs'
      | 'sm'
      | 'md'
      | 'lg';
  };

export {Badge};
