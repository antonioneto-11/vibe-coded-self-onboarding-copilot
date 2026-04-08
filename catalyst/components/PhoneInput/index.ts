import {default as PhoneInput} from './PhoneInput.svelte';
import type {BaseInputProps} from 'Catalyst/components/BaseInput';
import {baseInputTvProps} from 'Catalyst/components/BaseInput';
import {type VariantProps, tv} from 'tailwind-variants';

export type PhoneInputOwnProps = Partial<{
  initialCountry: string;
  value: string;
  displayValue: string;
  name: string;
}>;

export const phoneInputTvProps = tv({
  extend: baseInputTvProps,
  slots: {
    phoneInputWrapper: '',
    base: '[&_.iti--allow-dropdown]:w-full',
    input: '',
  },
  variants: {
    hidePlaceholder: {
      true: {
        input: 'placeholder:opacity-0',
      },
    },
    oneCharacterCountryDealCode: {
      true: {},
    },
    twoCharacterCountryDealCode: {
      true: {},
    },
    threeCharacterCountryDealCode: {
      true: {},
    },
    disabled: {
      true: {
        phoneInputWrapper:
          '[&_label]:!text-[--base-input-compound-variants-style-filled-and-disabled-true-label-color]',
      },
    },
    style: {
      filled: {
        input: `
          group-hover:rounded-[--country-code-select-slots-base-border-radius-left]
        `,
        base: `
          gap-[--phone-input-slots-base-item-spacing]
         [&_.iti--allow-dropdown>div]:p-0
         [&_.iti--allow-dropdown>div]:rounded-l-[--country-code-select-slots-base-border-radius-left]
          [&_.iti--allow-dropdown>div>div]:rounded-l-[--country-code-select-slots-base-border-radius-left]
          [&_.iti--allow-dropdown>div>div]:outline-none
          `,
      },
    },
  },
  compoundVariants: [
    {
      floating: false,
      style: undefined,
      oneCharacterCountryDealCode: true,
      class: {
        phoneInputWrapper: '[&_label]:translate-x-[70px]',
      },
    },
    {
      floating: false,
      style: undefined,
      twoCharacterCountryDealCode: true,
      class: {
        phoneInputWrapper: '[&_label]:translate-x-[80px]',
      },
    },
    {
      floating: false,
      style: undefined,
      threeCharacterCountryDealCode: true,
      class: {
        phoneInputWrapper: '[&_label]:translate-x-[90px]',
      },
    },
    {
      style: 'filled',
      size: '56dp',
      floating: false,
      oneCharacterCountryDealCode: true,
      class: {
        base: `
        [&_label]:pl-[calc(var(--phone-input-variants-size-56dp-base-item-spacing)+var(--spacing-10)+var(--spacing-0-5))]
      `,
      },
    },
    {
      style: 'filled',
      size: '56dp',
      floating: false,
      twoCharacterCountryDealCode: true,
      class: {
        base: `
        [&_label]:pl-[calc(var(--phone-input-variants-size-56dp-base-item-spacing)+var(--spacing-12)+var(--spacing-0-5))]
      `,
      },
    },
    {
      style: 'filled',
      size: '56dp',
      floating: false,
      threeCharacterCountryDealCode: true,
      class: {
        base: `
          [&_label]:pl-[calc(var(--country-code-select-variants-size-56dp-base-px)+var(--spacing-20)-var(--spacing-5))]
        `,
      },
    },
    {
      style: 'filled',
      size: '40dp',
      floating: false,
      oneCharacterCountryDealCode: true,
      class: {
        base: `
          [&_label]:pl-[calc(var(--base-input-slots-base-px)+var(--spacing-11)-var(--spacing-0-5))]
        `,
      },
    },
    {
      style: 'filled',
      size: '40dp',
      floating: false,
      twoCharacterCountryDealCode: true,
      class: {
        base: `
          [&_label]:pl-[calc(var(--base-input-slots-base-px)+var(--spacing-12)+var(--spacing-0-5))]
        `,
      },
    },
    {
      style: 'filled',
      size: '40dp',
      floating: false,
      threeCharacterCountryDealCode: true,
      class: {
        base: `
          [&_label]:pl-[calc(var(--base-input-slots-base-px)+var(--spacing-11)+var(--spacing-4))]
      `,
      },
    },
    {
      style: 'filled',
      invalid: false,
      disabled: false,
      class: {
        base: `
          [&_.iti--allow-dropdown>div>div]:border-[--palettes-neutral-50]
          [&_.iti--allow-dropdown>div>div]:border-r-0
          [&_.iti--allow-dropdown>div>div]:border-l-2
          [&_.iti--allow-dropdown>div>div]:border-t-2
          [&_.iti--allow-dropdown>div>div]:border-b-2

          hover:[&_.iti--allow-dropdown>div>div]:border-r-0
          hover:[&_.iti--allow-dropdown>div>div]:border-l-2
          hover:[&_.iti--allow-dropdown>div>div]:border-t-2
          hover:[&_.iti--allow-dropdown>div>div]:border-b-2
          hover:[&_.iti--allow-dropdown>div>div]:border-transparent

          focus:[&_.iti--allow-dropdown>div>div]:border-r-0
          focus:[&_.iti--allow-dropdown>div>div]:border-l-2
          focus:[&_.iti--allow-dropdown>div>div]:border-t-2
          focus:[&_.iti--allow-dropdown>div>div]:border-b-2
          focus:[&_.iti--allow-dropdown>div>div]:border-[--base-input-variants-state-focus-base-outline-color]

          [&_.iti--allow-dropdown>div>div]:bg-[--palettes-neutral-50]
          [&_.iti--allow-dropdown>div>div]:[&:has(input:focus)]:border-r-0
          [&_.iti--allow-dropdown>div>div]:[&:has(input:focus)]:border-l-2
          [&_.iti--allow-dropdown>div>div]:[&:has(input:focus)]:border-t-2
          [&_.iti--allow-dropdown>div>div]:[&:has(input:focus)]:border-b-2
          [&_.iti--allow-dropdown>div>div]:[&:has(input:focus)]:border-[--base-input-variants-state-focus-base-outline-color]
        `,
      },
    },
    {
      style: 'filled',
      invalid: true,
      class: {
        base: `
         [&_.iti--allow-dropdown>div]:bg-[--palettes-error-75]
         [&_.iti--allow-dropdown>div]:rounded-l-[--country-code-select-slots-base-border-radius-left]
          [&_.iti--allow-dropdown>div>div]:text-[--country-code-selector-compound-variants-style-filled-and-state-invalid-label-color]


          [&_.iti--allow-dropdown>div>div]:border-[--palettes-error-75]
          [&_.iti--allow-dropdown>div>div]:border-r-0
          [&_.iti--allow-dropdown>div>div]:border-l-2
          [&_.iti--allow-dropdown>div>div]:border-t-2
          [&_.iti--allow-dropdown>div>div]:border-b-2

          hover:[&_.iti--allow-dropdown>div>div]:border-r-0
          hover:[&_.iti--allow-dropdown>div>div]:border-l-2
          hover:[&_.iti--allow-dropdown>div>div]:border-t-2
          hover:[&_.iti--allow-dropdown>div>div]:border-b-2
          hover:[&_.iti--allow-dropdown>div>div]:border-transparent


          focus:[&_.iti--allow-dropdown>div>div]:border-r-0
          focus:[&_.iti--allow-dropdown>div>div]:border-l-2
          focus:[&_.iti--allow-dropdown>div>div]:border-t-2
          focus:[&_.iti--allow-dropdown>div>div]:border-b-2
          focus:[&_.iti--allow-dropdown>div>div]:border-[--base-input-variants-state-invalid-base-outline-color]

          [&_.iti--allow-dropdown>div>div]:[&:has(input:focus)]:border-r-0
          [&_.iti--allow-dropdown>div>div]:[&:has(input:focus)]:border-l-2
          [&_.iti--allow-dropdown>div>div]:[&:has(input:focus)]:border-t-2
          [&_.iti--allow-dropdown>div>div]:[&:has(input:focus)]:border-b-2
          [&_.iti--allow-dropdown>div>div]:[&:has(input:focus)]:border-[--base-input-variants-state-invalid-base-outline-color]
        `,
      },
    },
    {
      style: 'filled',
      disabled: true,
      class: {
        base: `
          [&_.iti--allow-dropdown>div]:bg-[--palettes-neutral-50]
          [&_.iti--allow-dropdown>div]:rounded-l-[--country-code-select-slots-base-border-radius-left]
          hover:[&_.iti--allow-dropdown>div>div]:bg-[--country-code-selector-variants-style-filled-base-bg-color]
        `,
        phoneInputWrapper: `
          w-full
        `,
      },
    },
  ],
});
export type PhoneInputTvProps = VariantProps<typeof phoneInputTvProps>;
export type PhoneInputProps = BaseInputProps &
  PhoneInputOwnProps &
  PhoneInputTvProps;

export {PhoneInput};
