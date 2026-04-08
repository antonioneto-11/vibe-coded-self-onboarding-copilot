import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {default as Checkbox} from './Checkbox.svelte';
import type {Class} from 'Catalyst/class';

export const checkboxTvProps = tv({
  slots: {
    base: `
      resizing-w-fixed
      resizing-h-fixed
      h-[--checkbox-slots-box-height]
      w-[--checkbox-slots-box-width]
      rounded-[--checkbox-slots-box-border-radius]

      [&[type='checkbox']]:outline
      [&[type='checkbox']]:outline-[--checkbox-slots-box-outline-color]
      [&[type='checkbox']]:outline-[length:--checkbox-slots-box-outline-width]
      [&[type='checkbox']]:outline-offset-[--checkbox-slots-box-outline-offset]

      [&[type='checkbox']]:focus:outline-[--checkbox-variants-state-focus-box-outline-color]
      [&[type='checkbox']]:focus:outline-[length:--checkbox-variants-state-focus-box-outline-width]
      [&[type='checkbox']]:focus:outline-offset-[--checkbox-variants-state-focus-box-outline-offset]

      [&[type='checkbox']]:focus:active:outline
      [&[type='checkbox']]:focus:active:outline-[--checkbox-slots-box-outline-color]
      [&[type='checkbox']]:focus:active:outline-[length:--checkbox-slots-box-outline-width]
      [&[type='checkbox']]:focus:active:outline-offset-[--checkbox-slots-box-outline-offset]

      [&[type='checkbox']]:text-xl/none
      [&[type='checkbox']]:ring-[0]
    `,
    label: `
      typography-[--checkbox-slots-label-typography]
      font-weight-[--checkbox-slots-label-font-weight]
      text-[--checkbox-slots-label-color]
    `,
    wrapper: `
      layout-row
      resizing-w-hug
      resizing-h-hug
      space-x-[--checkbox-slots-base-item-spacing]
    `,
  },
  variants: {
    checked: {
      true: {},
    },
    indeterminate: {
      true: {},
    },
    invalid: {
      true: {
        base: `
          [&[type='checkbox']]:bg-[--checkbox-variants-state-invalid-box-bg-color]
          [&[type='checkbox']]:focus:outline-[--checkbox-variants-state-invalid-focus-box-outline-color]
          [&[type='checkbox']]:focus:bg-[--checkbox-variants-state-invalid-focus-box-bg-color]
          [&[type='checkbox']]:active:bg-[--checkbox-variants-state-invalid-active-box-bg-color]
          [&[type='checkbox']]:hover:bg-[--checkbox-variants-state-invalid-hover-box-bg-color]
          [&[type='checkbox']]:outline-[--checkbox-variants-state-invalid-box-outline-color]
          [&[type='checkbox']]:focus:active:!outline-[--checkbox-variants-state-invalid-box-outline-color]
        `,
        label: `
          text-[--checkbox-variants-state-invalid-label-color]
        `,
      },
    },
    disabled: {
      true: {
        base: `
          [&[type='checkbox']]:!bg-[--checkbox-variants-disabled-true-box-bg-color]
          [&[type='checkbox']]:!outline-[--checkbox-variants-disabled-true-box-outline-color]
        `,
        label: `
          text-[--checkbox-variants-disabled-true-label-color]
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
          ![font:--checkbox-slots-label-typography]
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
          [&[type='checkbox']]:bg-[--checkbox-slots-box-bg-color]
          [&[type='checkbox']]:focus:bg-[--checkbox-variants-state-focus-box-bg-color]
          [&[type='checkbox']]:hover:bg-[--checkbox-variants-state-hover-box-bg-color]
          [&[type='checkbox']]:active:bg-[--checkbox-variants-state-active-box-bg-color]
        `,
      },
    },
    {
      checked: true,
      disabled: false,
      invalid: false,
      class: {
        base: `
          [&[type='checkbox']]:bg-[--checkbox-variants-has-value-true-box-bg-color]
          [&[type='checkbox']]:outline-[--checkbox-variants-has-value-true-box-outline-color]
          [&[type='checkbox']]:hover:bg-[--checkbox-compound-variants-has-value-true-and-state-hover-box-bg-color]
          [&[type='checkbox']]:active:bg-[--checkbox-compound-variants-has-value-true-and-state-active-box-bg-color]
          [&[type='checkbox']]:focus:bg-[--checkbox-compound-variants-has-value-true-and-state-focus-box-bg-color]
          [&[type='checkbox']]:focus:outline-[--checkbox-compound-variants-has-value-true-and-state-focus-box-outline-color]
          [&[type='checkbox']]:focus:active:outline-[--checkbox-variants-has-value-true-box-outline-color]

        `,
      },
    },
    {
      indeterminate: true,
      class: {
        base: `
          [&[type='checkbox']]:bg-[--checkbox-variants-has-value-true-box-bg-color]
          [&[type='checkbox']]:hover:bg-[--checkbox-compound-variants-has-value-true-and-state-hover-box-bg-color]
          [&[type='checkbox']]:active:bg-[--checkbox-compound-variants-has-value-true-and-state-active-box-bg-color]
          [&[type='checkbox']]:focus:bg-[--checkbox-compound-variants-has-value-true-and-state-focus-box-bg-color]
          [&[type='checkbox']]:outline-[--checkbox-variants-has-value-true-box-outline-color]
          [&[type='checkbox']]:focus:outline-[--checkbox-compound-variants-has-value-true-and-state-focus-box-outline-color]
          [&[type='checkbox']]:focus:active:outline-[--checkbox-variants-has-value-true-box-outline-color]
        `,
      },
    },
    {
      invalid: true,
      checked: true,
      disabled: false,
      class: {
        base: `
          [&[type='checkbox']]:!bg-[--checkbox-compound-variants-has-value-true-and-state-invalid-box-bg-color]
          [&[type='checkbox']]:focus:!bg-[--checkbox-compound-variants-has-value-true-and-state-invalid-focus-box-bg-color]
          [&[type='checkbox']]:active:!bg-[--checkbox-compound-variants-has-value-true-and-state-invalid-active-box-bg-color]
          [&[type='checkbox']]:hover:!bg-[--checkbox-compound-variants-has-value-true-and-state-invalid-hover-box-bg-color]
        `,
      },
    },
    {
      indeterminate: true,
      invalid: true,
      disabled: false,
      class: {
        base: `
          [&[type='checkbox']]:!bg-[--checkbox-compound-variants-has-value-true-and-state-invalid-box-bg-color]
          [&[type='checkbox']]:focus:!bg-[--checkbox-compound-variants-has-value-true-and-state-invalid-focus-box-bg-color]
          [&[type='checkbox']]:active:!bg-[--checkbox-compound-variants-has-value-true-and-state-invalid-active-box-bg-color]
          [&[type='checkbox']]:hover:!bg-[--checkbox-compound-variants-has-value-true-and-state-invalid-hover-box-bg-color]
          [&[type='checkbox']]:!outline-[--checkbox-variants-state-invalid-box-outline-color]
          [&[type='checkbox']]:focus:!outline-[--checkbox-variants-state-invalid-focus-box-outline-color]
          [&[type='checkbox']]:focus:active:!outline-[--checkbox-variants-state-invalid-box-outline-color]
        `,
      },
    },
  ],
  defaultVariants: {
    checked: false,
    indeterminate: false,
    invalid: false,
    disabled: false,
    size: 'md',
  },
});

export type CheckboxOwnProps = Partial<{
  id: string;
  label: string;
  labelSize: string;
  labelColor: string;
  labelWeight: string;
}>;
export type CheckboxTvProps = VariantProps<typeof checkboxTvProps>;
export type CheckboxProps = CheckboxOwnProps & CheckboxTvProps & Class;

export {Checkbox};
