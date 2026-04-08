import type {HTMLInputAttributes} from 'svelte/elements';
import type {Action} from 'svelte/action';
import {type VariantProps, tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {default as BaseInput} from './BaseInput.svelte';
import {
  baseInputSlotsBaseResizingW,
  baseInputSlotsBaseResizingH,
  baseInputSlotsLabelWrapperResizingW,
  baseInputSlotsLabelWrapperResizingH,
} from 'Catalyst/tokens/output/base-input/base-input';

export const baseInputTvProps = tv({
  slots: {
    base: `
      flex items-center relative
      w-full
    `,
    container: '',
    inputWrapper: `
      w-full
      rounded-[--base-input-slots-base-border-radius]
      outline
      [outline-width:--base-input-slots-base-outline-width]
      outline-offset-[--base-input-slots-base-outline-offset]
      border-none
      bg-[--base-input-slots-base-bg-color]
      flex items-center
      group
    `,
    input: `
      ${baseInputSlotsBaseResizingW}
      ${baseInputSlotsBaseResizingH}
      w-full
      peer
      text-[--base-input-slots-input-value-color]
      [font:--base-input-slots-input-value-typography]
      font-[--base-input-slots-input-value-font-weight]
      placeholder:text-[--base-input-slots-placeholder-color]
      placeholder:[font:--base-input-slots-placeholder-typography]
      placeholder:font-[--base-input-slots-placeholder-font-weight]
      gap-[--base-input-slots-base-item-spacing]
      px-[--base-input-slots-base-px]
      focus:ring-offset-0
      focus:ring-0
      border-none
      outline-none
      bg-transparent
      placeholder:opacity-0
      group-focus-within:placeholder:opacity-100
    `,
    label: `
      ${baseInputSlotsLabelWrapperResizingW}
      ${baseInputSlotsLabelWrapperResizingH}
      text-md
      bg-white
      absolute
      left-0
      duration-100
      ease-linear
      rounded-[--base-input-slots-label-wrapper-border-radius]
      text-[--base-input-slots-label-color]
      [font:--base-input-slots-label-typography]
      [font-weight:--base-input-slots-label-font-weight]
      bg-[--base-input-slots-label-wrapper-bg-color]
      group-focus-within:text-[--base-input-variants-state-focus-label-color]
      peer-invalid:text-[--base-input-variants-state-invalid-label-color]
      peer-[:invalid:hover]:text-[--base-input-variants-state-invalid-label-color]
      peer-[:invalid:active]:text-[--base-input-variants-state-invalid-label-color]
      peer-[:invalid:focus]:bg-[--base-input-variants-floating-label-true-label-wrapper-bg-color]
      peer-[:invalid:focus]:text-[--base-input-variants-state-invalid-label-color]
      peer-[:invalid:focus]:[font:--base-input-variants-floating-label-true-label-typography]
    `,
  },
  variants: {
    showPlaceholder: {
      true: {
        input: `
          placeholder:opacity-100
        `,
      },
    },
    size: {
      '40dp': {
        input: `
          h-[--base-input-variants-size-40dp-base-height]
        `,
      },
      '56dp': {
        input: `
          h-[--base-input-variants-size-56dp-base-height]
          px-[--base-input-variants-size-56dp-base-px]
          gap-[--base-input-variants-size-56dp-base-item-spacing]
          [font:--base-input-variants-size-56dp-input-value-typography]
          [font-weight:--base-input-variants-size-56dp-input-value-font-weight]
          placeholder:[font:--base-input-variants-size-56dp-placeholder-typography]
          placeholder:font-[--base-input-variants-size-56dp-placeholder-font-weight]
        `,
        label: `
          [font:--base-input-variants-size-56dp-label-typography]
          [font-weight:--base-input-variants-size-56dp-label-font-weight]
        `,
      },
    },
    style: {
      filled: {
        inputWrapper: `
          hover:bg-[--base-input-compound-variants-style-filled-and-state-hover-base-bg-color]
          [outline-width:--base-input-variants-style-filled-base-outline-width]
          [outline-offset:--base-input-variants-style-filled-base-outline-offset]
          bg-[--base-input-variants-style-filled-base-bg-color]
          outline-[--base-input-variants-style-filled-base-outline-color]
        `,
        label: `
          text-[--base-input-variants-style-filled-label-color]
        `,
        input: `
          text-[--base-input-variants-style-filled-input-value-color]
          placeholder:text-[--base-input-variants-style-filled-placeholder-color]
        `,
      },
    },
    disabled: {
      false: {
        inputWrapper: `
          [&:has(>:focus)]:bg-[--base-input-slots-base-bg-color]
        `,
        label: `
          text-[--base-input-slots-label-color]
        `,
      },
      true: {
        inputWrapper: `
          bg-[--base-input-variants-disabled-true-base-bg-color]
          outline-[--base-input-variants-disabled-true-base-outline-color]
        `,
        label: `
          text-[--base-input-variants-disabled-true-label-color]
        `,
        input: `
          text-[--base-input-variants-disabled-true-input-value-color]
          placeholder:text-[--base-input-variants-disabled-true-placeholder-color]
        `,
      },
    },
    floating: {
      false: {
        label: `
          translate-x-[--base-input-slots-base-px]
          translate-y-1/2
          [font:--base-input-slots-label-typography]
          [font-weight:--base-input-slots-label-font-weight]
          px-[--base-input-slots-label-wrapper-px]
          group-focus-within:translate-x-[--base-input-variants-floating-label-true-label-wrapper-position-x]
          group-focus-within:translate-y-[--base-input-variants-floating-label-true-label-wrapper-position-y]
          group-focus-within:bg-[--base-input-variants-floating-label-true-label-wrapper-bg-color]
          group-focus-within:[font:--base-input-variants-floating-label-true-label-typography]
          group-focus-within:px-[--base-input-variants-floating-label-true-label-wrapper-px]
        `,
      },
      true: {
        label: `
          translate-x-[--base-input-variants-floating-label-true-label-wrapper-position-x]
          translate-y-[--base-input-variants-floating-label-true-label-wrapper-position-y]
          bg-[--base-input-variants-floating-label-true-label-wrapper-bg-color]
          [font:--base-input-variants-floating-label-true-label-typography]
          px-[--base-input-variants-floating-label-true-label-wrapper-px]
        `,
      },
    },
    invalid: {
      true: {
        inputWrapper: `
          outline-[--base-input-variants-state-invalid-base-outline-color]
          hover:bg-[--base-input-variants-state-invalid-hover-base-bg-color]
          hover:outline-[--base-input-variants-state-invalid-base-outline-color]
          [&:has(input:active)]:bg-[--base-input-variants-state-invalid-active-base-bg-color]
          [&:has(>input:active)]:outline-[--base-input-variants-state-invalid-base-outline-color]
          focus-within:outline-[--base-input-variants-state-invalid-base-outline-color]
          focus-within:[outline-width:--base-input-variants-state-focus-base-outline-width]
          focus-within:outline-offset-[--base-input-variants-state-focus-base-outline-offset]
        `,
        input: `
          text-[--base-input-variants-state-invalid-input-value-color]
          placeholder:text-[--base-input-variants-state-invalid-placeholder-color]
        `,
        label: `
          text-[--base-input-variants-state-invalid-label-color]
          group-focus-within:text-[--base-input-variants-state-invalid-label-color]
        `,
      },
    },
  },
  compoundVariants: [
    {
      disabled: false,
      invalid: false,
      class: {
        inputWrapper: `
          bg-[--base-input-slots-base-bg-color]
          outline-[--base-input-slots-base-outline-color]
          hover:bg-[--base-input-variants-state-hover-base-bg-color]
          [&:has(input:active)]:bg-[--base-input-variants-state-active-base-bg-color]
          focus-within:outline-[--base-input-variants-state-focus-base-outline-color]
          focus-within:[outline-width:--base-input-variants-state-focus-base-outline-width]
          focus-within:outline-offset-[--base-input-variants-state-focus-base-outline-offset]
        `,
      },
    },
    {
      style: 'filled',
      size: '56dp',
      floating: false,
      class: {
        label: `
          group-focus-within:translate-y-[--base-input-compound-variants-style-filled-and-size-56dp-and-floating-label-true-label-wrapper-position-y]
        `,
        inputWrapper: `
          bg-[--base-input-variants-style-filled-base-bg-color]
          hover:bg-[--base-input-compound-variants-style-filled-and-state-hover-base-bg-color]
        `,
      },
    },
    {
      style: 'filled',
      size: '56dp',
      floating: true,
      class: {
        label: `
          translate-y-[--base-input-compound-variants-style-filled-and-size-56dp-and-floating-label-true-label-wrapper-position-y]
          peer-[:invalid:focus][font:--base-input-compound-variants-style-filled-and-size-56dp-and-floating-label-true-label-typography]
        `,
        inputWrapper: `
          bg-[--base-input-variants-style-filled-base-bg-color]
          hover:bg-[--base-input-compound-variants-style-filled-and-state-hover-base-bg-color]
        `,
      },
    },
    {
      style: 'filled',
      size: '40dp',
      floating: true,
      class: {
        label: `
          translate-y-[--base-input-compound-variants-style-filled-and-size-40dp-and-floating-label-true-label-wrapper-position-y]
        `,
        inputWrapper: `
          bg-[--base-input-variants-style-filled-base-bg-color]
          hover:bg-[--base-input-compound-variants-style-filled-and-state-hover-base-bg-color]
        `,
      },
    },
    {
      style: 'filled',
      size: '40dp',
      floating: false,
      class: {
        label: `
          group-focus-within:translate-y-[--base-input-compound-variants-style-filled-and-size-40dp-and-floating-label-true-label-wrapper-position-y]
        `,
        inputWrapper: `
          bg-[--base-input-variants-style-filled-base-bg-color]
          hover:bg-[--base-input-compound-variants-style-filled-and-state-hover-base-bg-color]
        `,
      },
    },
    {
      style: 'filled',
      floating: true,
      class: {
        label: `
          translate-x-[--base-input-compound-variants-style-filled-and-floating-label-true-label-wrapper-position-x]
          bg-[--base-input-compound-variants-style-filled-and-floating-label-true-label-wrapper-bg-color]
          px-[--base-input-compound-variants-style-filled-and-floating-label-true-label-wrapper-px]
        `,
      },
    },
    {
      style: 'filled',
      floating: false,
      class: {
        label: `
          group-focus-within:translate-x-[--base-input-compound-variants-style-filled-and-floating-label-true-label-wrapper-position-x]
          group-focus-within:bg-[--base-input-compound-variants-style-filled-and-floating-label-true-label-wrapper-bg-color]
          group-focus-within:px-[--base-input-compound-variants-style-filled-and-floating-label-true-label-wrapper-px]
        `,
      },
    },
    {
      size: '56dp',
      floating: true,
      class: {
        label: `
          translate-y-[--base-input-compound-variants-style-filled-and-size-56dp-and-floating-label-true-label-wrapper-position-y]
          [font:--base-input-compound-variants-size-56dp-and-floating-label-true-label-typography]
          peer-[:invalid:focus]:[font:--base-input-compound-variants-size-56dp-and-floating-label-true-label-typography]
          py-[0]
        `,
        input: `
          [font:--base-input-variants-size-56dp-input-value-typography]
          [font-weight:--base-input-variants-size-56dp-input-value-font-weight]
          placeholder:[font:--base-input-variants-size-56dp-placeholder-typography]
          placeholder:font-[--base-input-variants-size-56dp-placeholder-font-weight]
        `,
      },
    },
    {
      size: '56dp',
      floating: false,
      class: {
        label: `
          group-focus-within:translate-y-[--base-input-compound-variants-style-filled-and-size-56dp-and-floating-label-true-label-wrapper-position-y]
          group-focus-within:[font:--base-input-compound-variants-size-56dp-and-floating-label-true-label-typography]
          [font:--base-input-variants-size-56dp-label-typography]
          [font-weight:--base-input-variants-size-56dp-label-font-weight]
          group-focus-within:py-[0]
          py-[2px]
        `,
      },
    },
    {
      style: 'filled',
      disabled: true,
      class: {
        inputWrapper: `
          bg-[--base-input-compound-variants-style-filled-and-disabled-true-base-bg-color]
          outline-[--base-input-compound-variants-style-filled-and-disabled-true-base-outline-color]
          hover:bg-[--base-input-compound-variants-style-filled-and-disabled-true-base-bg-color]
          [&:has(input:hover)]:bg-[--base-input-compound-variants-style-filled-and-disabled-true-base-bg-color]
          hover:bg-[--base-input-compound-variants-style-filled-and-disabled-true-base-bg-color]
        `,
        input: `
          text-[--base-input-compound-variants-style-filled-and-disabled-true-input-value-color]
          placeholder:text-[--base-input-compound-variants-style-filled-and-disabled-true-placeholder-color]
        `,
        label: `
          text-[--base-input-compound-variants-style-filled-and-disabled-true-label-color]
        `,
      },
    },
    {
      style: 'filled',
      invalid: true,
      class: {
        inputWrapper: `
          bg-[--base-input-compound-variants-style-filled-and-state-invalid-base-bg-color]
          outline-[--base-input-compound-variants-style-filled-and-state-invalid-base-outline-color]
          hover:bg-[--base-input-compound-variants-style-filled-and-state-invalid-hover-base-bg-color]
          [&:has(input:hover)]:bg-[--base-input-compound-variants-style-filled-and-state-invalid-hover-base-bg-color]
          hover:bg-[--base-input-compound-variants-style-filled-and-state-invalid-hover-base-bg-color]
        `,
        input: `
          text-[--base-input-compound-variants-style-filled-and-state-invalid-input-value-color]
          placeholder:text-[--base-input-compound-variants-style-filled-and-state-invalid-placeholder-color]
        `,
        label: `
          text-[--base-input-compound-variants-style-filled-and-state-invalid-label-color]
        `,
      },
    },
    {
      size: '56dp',
      invalid: true,
      class: {
        label: `
          peer-[:invalid:focus]:[font:--base-input-compound-variants-size-56dp-and-floating-label-true-label-typography]
        `,
      },
    },
    {
      style: 'filled',
      class: {
        inputWrapper: `
          [&:has(input:active)]:bg-[--base-input-compound-variants-style-filled-and-state-active-base-bg-color]
        `,
      },
    },
  ],
  defaultVariants: {
    size: '40dp',
    disabled: false,
    invalid: false,
    style: undefined,
  },
});

export type BaseInputTvProps = VariantProps<typeof baseInputTvProps>;

export type BaseInputOwnProps = Partial<{
  label: string;
  inputTestId: string;
  labelTestId: string;
  ref: HTMLInputElement;
  action: Action;
  floating: boolean;
}>;

export type BaseInputProps = Omit<HTMLInputAttributes, 'size'> &
  BaseInputTvProps &
  BaseInputOwnProps &
  Class;

export {BaseInput};
