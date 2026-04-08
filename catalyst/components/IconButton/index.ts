import type {HTMLButtonAttributes} from 'svelte/elements';
import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {type IconProps} from 'Catalyst/components/Icon';
import {
  iconButtonSlotsBaseResizingH,
  iconButtonSlotsBaseResizingW,
} from 'Catalyst/tokens/output/icon-button';
import {default as IconButton} from './IconButton.svelte';

export const iconButtonTvProps = tv({
  slots: {
    base: `
      ${iconButtonSlotsBaseResizingH}
      ${iconButtonSlotsBaseResizingW}
      rounded-[--icon-button-base-border-radius]
      focus:outline-offset-0
      focus:ring-0
      focus-visible:ring
      focus-visible:ring-[length:--icon-button-base-focus-ring-width]
      focus-visible:ring-[--icon-button-base-focus-ring-color]
    `,
    icon: '',
  },
  variants: {
    size: {
      xl: {
        base: `
          px-[--icon-button-variants-size-xl-px]
          py-[--icon-button-variants-size-xl-py]
        `,
      },
      lg: {
        base: `
          px-[--icon-button-variants-size-lg-px]
          py-[--icon-button-variants-size-lg-py]
        `,
      },
      md: {
        base: `
          px-[--icon-button-variants-size-md-px]
          py-[--icon-button-variants-size-md-py]
        `,
      },
      sm: {
        base: `
          px-[--icon-button-variants-size-sm-px]
          py-[--icon-button-variants-size-sm-py]
        `,
      },
    },
    style: {
      filled: {
        base: `
          bg-[--icon-button-variants-style-filled-surface-default]
          text-[--icon-button-variants-style-filled-on-surface-default]
          hover:bg-[--icon-button-variants-style-filled-surface-hover]
          focus-visible:bg-[--icon-button-variants-style-filled-surface-focus]
          active:bg-[--icon-button-variants-style-filled-surface-active]
          disabled:bg-[--icon-button-variants-style-filled-surface-disabled]
          disabled:text-[--icon-button-variants-style-filled-on-surface-disabled]
        `,
      },
      outlined: {
        base: `
          bg-[--icon-button-variants-style-outlined-surface-default] 
          text-[--icon-button-variants-style-outlined-on-surface-default]
          outline
          outline-1
          outline-[--icon-button-variants-style-outlined-on-surface-default]
          hover:bg-[--icon-button-variants-style-outlined-surface-hover]
          focus:outline-1
          focus:outline-[--icon-button-variants-style-outlined-on-surface-default]
          focus-visible:bg-[--icon-button-variants-style-outlined-surface-focus]
          focus-visible:outline-none active:bg-[--icon-button-variants-style-outlined-surface-active]
          disabled:bg-[--icon-button-variants-style-outlined-surface-disabled]
          disabled:text-[--icon-button-variants-style-outlined-on-surface-disabled]
          disabled:outline-[--icon-button-variants-style-outlined-surface-disabled]
        `,
      },
      standard: {
        base: `
          bg-[--icon-button-variants-style-standard-surface-default]
          text-[--icon-button-variants-style-standard-on-surface-default]
          hover:bg-[--icon-button-variants-style-standard-surface-hover]
          focus-visible:bg-[--icon-button-variants-style-standard-surface-focus]
          active:bg-[--icon-button-variants-style-standard-surface-active]
          disabled:bg-[--icon-button-variants-style-standard-surface-disabled]
          disabled:text-[--icon-button-variants-style-standard-on-surface-disabled]
        `,
      },
      tonal: {
        base: `
          bg-[--icon-button-variants-style-tonal-surface-default]
          text-[--icon-button-variants-style-tonal-on-surface-default]
          hover:bg-[--icon-button-variants-style-tonal-surface-hover]
          focus-visible:bg-[--icon-button-variants-style-tonal-surface-focus]
          active:bg-[--icon-button-variants-style-tonal-surface-active]
          disabled:bg-[--icon-button-variants-style-tonal-surface-disabled]
          disabled:text-[--icon-button-variants-style-tonal-on-surface-disabled]
        `,
      },
    },
  },
  defaultVariants: {
    size: 'md',
    style: 'standard',
  },
});

export type IconButtonTVProps = VariantProps<typeof iconButtonTvProps>;

export type IconButtonOwnProps = Partial<{
  icon: IconProps['name'];
  iconFilled: IconProps['filled'];
}>;

export type IconButtonProps = HTMLButtonAttributes &
  IconButtonTVProps &
  IconButtonOwnProps &
  Class;

export {IconButton};
