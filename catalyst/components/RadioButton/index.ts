import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';

export const radioButtonTvProps = tv({
  slots: {
    base: `
      resizing-w-fixed
      resizing-h-fixed
      h-[--radio-button-slots-box-height]
      w-[--radio-button-slots-box-width]
      appearance-none
      rounded-full

      outline
      outline-[--radio-button-slots-box-outline-color]
      outline-[length:--radio-button-slots-box-outline-width]
      outline-offset-[--radio-button-slots-box-outline-offset]

      focus:outline-[--radio-button-variants-state-focus-box-outline-color]
      focus:outline-[length:--radio-button-variants-state-focus-box-outline-width]
      focus:outline-offset-[--radio-button-variants-state-focus-box-outline-offset]

      focus:active:outline
      focus:active:outline-[--radio-button-slots-box-outline-color]
      focus:active:outline-[length:--radio-button-slots-box-outline-width]
      focus:active:outline-offset-[--radio-button-slots-box-outline-offset]

      text-xl/none
      !ring-[0]
      border-none
    `,
    label: `
      typography-[--radio-button-slots-label-typography]
      font-weight-[--radio-button-slots-label-font-weight]
      text-[--radio-button-slots-label-color]
    `,
    wrapper: `
      layout-row
      resizing-w-hug
      resizing-h-hug
      space-x-[--radio-button-slots-base-item-spacing]
    `,
  },
  variants: {
    checked: {
      true: {},
    },
    invalid: {
      true: {
        base: `
          bg-[--radio-button-variants-state-invalid-box-bg-color]
          focus:outline-[--radio-button-variants-state-invalid-focus-box-outline-color]
          focus:bg-[--radio-button-variants-state-invalid-focus-box-bg-color]
          active:bg-[--radio-button-variants-state-invalid-active-box-bg-color]
          hover:bg-[--radio-button-variants-state-invalid-hover-box-bg-color]
          outline-[--radio-button-variants-state-invalid-box-outline-color]
          focus:active:!outline-[--radio-button-variants-state-invalid-box-outline-color]
        `,
        label: `
          text-[--radio-button-variants-state-invalid-label-color]
        `,
      },
    },
    disabled: {
      true: {
        base: `
          !bg-[--radio-button-variants-disabled-true-box-bg-color]
          !outline-[--radio-button-variants-disabled-true-box-outline-color]
        `,
        label: `
          text-[--radio-button-variants-disabled-true-label-color]
        `,
      },
    },
    size: {
      sm: {
        label: `
          ![font:--font-size-text-xs]
        `,
      },
      md: {
        label: `
          ![font:--radio-button-slots-label-typography]
        `,
      },
    },
  },
  compoundVariants: [
    {
      checked: false,
      disabled: false,
      invalid: false,
      class: {
        base: `
          !bg-[--radio-button-slots-box-bg-color]
          focus:!bg-[--radio-button-variants-state-focus-box-bg-color]
          hover:!bg-[--radio-button-variants-state-hover-box-bg-color]
          active:!bg-[--radio-button-variants-state-active-box-bg-color]
        `,
      },
    },
    {
      checked: true,
      disabled: false,
      invalid: false,
      class: {
        base: `
          !bg-[--radio-button-variants-has-value-true-box-bg-color]
          outline-[--radio-button-variants-has-value-true-box-outline-color]
          hover:!bg-[--radio-button-compound-variants-has-value-true-and-state-hover-box-bg-color]
          active:!bg-[--radio-button-compound-variants-has-value-true-and-state-active-box-bg-color]
          focus:!bg-[--radio-button-compound-variants-has-value-true-and-state-focus-box-bg-color]
          focus:!outline-[--radio-button-compound-variants-has-value-true-and-state-focus-box-outline-color]
          focus:active:!outline-[--radio-button-variants-has-value-true-box-outline-color]

        `,
      },
    },
    {
      invalid: true,
      checked: true,
      disabled: false,
      class: {
        base: `
          !bg-[--radio-button-compound-variants-has-value-true-and-state-invalid-box-bg-color]
          focus:!bg-[--radio-button-compound-variants-has-value-true-and-state-invalid-focus-box-bg-color]
          active:!bg-[--radio-button-compound-variants-has-value-true-and-state-invalid-active-box-bg-color]
          hover:!bg-[--radio-button-compound-variants-has-value-true-and-state-invalid-hover-box-bg-color]
        `,
      },
    },
  ],
  defaultVariants: {
    checked: false,
    invalid: false,
    disabled: false,
    size: 'md',
  },
});

export type RadioButtonOwnProps = Partial<{
  id: string;
  name: string;
  value: string;
  label: string;
  group: string;
  labelClass: string;
}>;
export type RadioButtonTvProps = VariantProps<typeof radioButtonTvProps>;
export type RadioButtonProps = RadioButtonOwnProps & RadioButtonTvProps & Class;

export {default as RadioButton} from './RadioButton.svelte';
