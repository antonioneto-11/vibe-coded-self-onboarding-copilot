import {type VariantProps, tv} from 'tailwind-variants';
import {default as AddressInput} from './AddressInput.svelte';
import type {BaseInputProps} from 'Catalyst/components/BaseInput';

export const addressInputTvProps = tv({
  slots: {
    leadingIcon: `
      text-[--base-input-slots-label-color]
      absolute
      translate-x-[--base-input-slots-base-px]
    `,
    addressInputWrapper: `
      [&_input]:pl-[calc(var(--base-input-slots-base-px)+1rem+var(--base-input-slots-base-item-spacing))]
      [&_input]:text-ellipsis
    `,
    options: `
      overflow-y-auto
      styled-scrollbar-inset
      px-0
      z-10
      py-1
    `,
    option: `
      cursor-pointer
      w-full
      text-[--palettes-neutral-675]
    `,
  },
  variants: {
    size: {
      '56dp': {
        leadingIcon: `
          [font-size:var(--address-input-variants-size-56dp-leading-icon-size)]
          translate-x-[--base-input-variants-size-56dp-base-px]
        `,
        addressInputWrapper: `
          [&_input]:pl-[calc(var(--base-input-variants-size-56dp-base-px)+1.25rem+var(--base-input-variants-size-56dp-base-item-spacing))]
        `,
      },
    },
    style: {
      filled: {},
    },
    floating: {
      false: {
        addressInputWrapper: `
          [&_label]:translate-x-[calc(var(--base-input-slots-base-px)+1rem+var(--base-input-slots-base-item-spacing))]
        `,
      },
    },
    invalid: {
      true: {
        leadingIcon: `
          text-[--base-input-variants-state-invalid-input-value-color]
        `,
      },
    },
    disabled: {
      true: {
        leadingIcon: `
          text-[--base-input-variants-disabled-true-label-color]
        `,
      },
    },
  },
  compoundVariants: [
    {
      size: '56dp',
      floating: false,
      class: {
        addressInputWrapper: `
          [&_label]:translate-x-[calc(var(--base-input-variants-size-56dp-base-px)+1.25rem+var(--base-input-variants-size-56dp-base-item-spacing))]
        `,
      },
    },
  ],
  defaultVariants: {
    style: undefined,
  },
});

export type AddressInputTvProps = VariantProps<typeof addressInputTvProps>;

export type AddressInputProps = BaseInputProps & AddressInputTvProps;

export {AddressInput};
