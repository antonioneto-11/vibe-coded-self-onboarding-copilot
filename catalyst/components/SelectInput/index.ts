import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {default as SelectInput} from './SelectInput.svelte';
import {baseInputTvProps} from '../BaseInput';
import type {Class} from 'Catalyst/class';
import type {HTMLInputAttributes} from 'svelte/elements';

export const selectInputTvProps = tv({
  extend: baseInputTvProps,
  slots: {
    base: `
      w-full
    `,
    container: '',
    trailingIcon: '',
    trailingIconWrapper: 'flex items-center justify-center',
    input: ` 
      flex 
      items-center 
      justify-between`,
    options: `
      overflow-y-auto
      styled-scrollbar-inset
    `,
    option: `
      cursor-pointer
      w-full
      [&_span]:text-[--palettes-neutral-675]
    `,
    placeholder: '',
    description: `
      text-sm 
      text-[--palettes-neutral-500]
    `,
    selected: `
      bg-[--menu-item-default-slots-base-hover]
    `,
    menuWrapper: `
      px-0
      z-50
      py-0
      [&>ul]:py-1
    `,
    selectedOption: `
      truncate
    `,
  },
  variants: {
    disabled: {
      true: {
        trailingIcon:
          'text-[--select-input-variants-disabled-true-trailing-icon-color]',
      },
    },
    invalid: {
      true: {
        option: `
          focus:bg-[--palettes-error-50]
          aria-selected:bg-[--palettes-error-50]
        `,
        selected: `
          bg-[--palettes-error-50]
        `,
        trailingIcon:
          'text-[--select-input-variants-state-invalid-trailing-icon-color]',
      },
    },
    style: {
      filled: {
        trailingIconWrapper: `
          bg-[--select-input-variants-style-filled-trailing-icon-wrapper-bg-color]
          active:bg-[--select-input-compound-variants-style-filled-and-state-active-trailing-icon-wrapper-bg-color]
          focus:bg-[--select-input-variants-style-filled-trailing-icon-wrapper-bg-color]
          group-hover:bg-[--select-input-compound-variants-style-filled-and-state-hover-trailing-icon-wrapper-bg-color]
          rounded-br-[--select-input-variants-style-filled-trailing-icon-wrapper-border-radius-br]
          rounded-tr-[--select-input-variants-style-filled-trailing-icon-wrapper-border-radius-tr]
          `,
      },
    },
  },
  compoundVariants: [
    {
      style: 'filled',
      size: '40dp',
      class: {
        input: 'pr-0',
        trailingIconWrapper: `
        h-[--select-input-compound-variants-style-filled-and-size-40dp-trailing-icon-wrapper-height]
        px-[--select-input-compound-variants-style-filled-and-size-40dp-trailing-icon-wrapper-px]
        `,
      },
    },
    {
      style: 'filled',
      size: '56dp',
      class: {
        input: 'pr-0',
        trailingIconWrapper: `
        h-[--select-input-compound-variants-style-filled-and-size-56dp-trailing-icon-wrapper-height]
        px-[--select-input-compound-variants-style-filled-and-size-56dp-trailing-icon-wrapper-px]
        focus:h-[--select-input-compound-variants-style-filled-and-size-56dp-and-state-focus-trailing-icon-wrapper-height]
        focus:pr-[--select-input-compound-variants-style-filled-and-size-56dp-and-state-focus-trailing-icon-wrapper-pr]
        `,
      },
    },
    {
      style: 'filled',
      invalid: true,
      class: {
        trailingIconWrapper: `
          bg-[--select-input-compound-variants-style-filled-and-state-invalid-trailing-icon-wrapper-bg-color]
          group-hover:bg-[--select-input-compound-variants-style-filled-and-state-invalid-hover-trailing-icon-wrapper-bg-color]
        `,
      },
    },
    {
      style: 'filled',
      disabled: true,
      class: {
        trailingIconWrapper: `
        bg-[--select-input-compound-variants-style-filled-and-disabled-true-trailing-icon-wrapper-bg-color]
          group-hover:bg-[--select-input-compound-variants-style-filled-and-disabled-true-trailing-icon-wrapper-bg-color]

        `,
      },
    },
  ],
  defaultVariants: {
    style: undefined,
    size: '40dp',
  },
});

export type SelectInputTVProps = VariantProps<typeof selectInputTvProps>;

export type Option = {value: string; label: string; description?: string};

export type SelectInputOwnProps = Partial<{
  labelText?: string;
  placeholder?: string;
  options?: Option[];
  labelTestId?: string;
  overflowPadding?: {top?: number; bottom?: number};
  sameWidth?: boolean;
  /** Please add rootElement if you want to use this component in a web component  */
  rootElement?: HTMLElement;
}>;

export type SelectInputProps = Omit<HTMLInputAttributes, 'size'> &
  SelectInputTVProps &
  SelectInputOwnProps &
  Class;

export {SelectInput};
