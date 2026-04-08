import {type VariantProps, tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {default as InputButton} from './InputButton.svelte';
import {
  inputButtonSlotsBaseResizingW,
  inputButtonSlotsBaseResizingH,
  inputButtonSlotsBaseBorderRadius,
  inputButtonSlotsIconDensity,
} from 'Catalyst/tokens/output/base-input/input-button';

export const inputButtonTvProps = tv({
  slots: {
    base: `
      layout-row
      w-[${inputButtonSlotsBaseResizingW}]
      h-[${inputButtonSlotsBaseResizingH}]
      rounded-[${inputButtonSlotsBaseBorderRadius}]
      hover:bg-[--input-button-variants-state-hover-color]
      focus:bg-[--input-button-variants-state-focus-color]
      focus:outline-offset-[0px]
      focus:ring-[--input-button-slots-base-outline-width]
      active:outline-[--input-button-variants-focus-outline-color]
      active:bg-[--input-button-variants-state-pressed-color]
      disabled:bg-[--input-button-variants-state-disabled-color]
    `,
    leadingIcon: `
      ${inputButtonSlotsIconDensity}
      *:text-[--input-button-slots-base-icon-color]
    `,
    label: `
      text-[--input-button-slots-on-surface-color]
    `,
  },
  variants: {
    size: {
      '48dp': {
        base: `
          py-[--input-button-variants-size-48dp-py]
          px-[--input-button-variants-size-48dp-px]
          gap-[--input-button-variants-size-48dp-item-spacing]
        `,
        label: `
          [font:--input-button-variants-size-48dp-typography]
          ![font-weight:--input-button-slot-label-font-weight]
        `,
        leadingIcon: `
          text-[--input-button-variants-size-48dp-icon-size]
        `,
      },
      '32dp': {
        base: `
          py-[--input-button-slots-base-py]
          px-[--input-button-slots-base-px]
          gap-[--input-button-slots-base-item-spacing]
        `,
        label: `
          [font:--input-button-slots-label-typography]
          ![font-weight:--input-button-slot-label-font-weight]
        `,
        leadingIcon: `
          text-[--input-button-slots-icon-size]
        `,
      },
    },
    disabled: {
      false: {
        base: `
          bg-[--input-button-slots-base-color]
        `,
      },
      true: {
        base: `
          bg-[--input-button-variants-state-disabled-color]
        `,
        leadingIcon: `
          text-[--input-button-variants-disabled-icon-color]
        `,
        label: `
          text-[--input-button-variants-disabled-on-surface-color]
        `,
      },
    },
  },
  defaultVariants: {
    size: '32dp',
    disabled: false,
  },
});

export type InputButtonTvProps = VariantProps<typeof inputButtonTvProps>;

export type InputButtonOwnProps = Partial<{
  label: string;
  size: string;
  leadingIcon: string;
  testId: string;
}>;

export type InputButtonProps = InputButtonTvProps & InputButtonOwnProps & Class;

export {InputButton};
