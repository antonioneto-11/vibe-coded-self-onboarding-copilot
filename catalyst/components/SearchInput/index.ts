import type {Class} from 'Catalyst/class';
import type {BaseInputOwnProps} from 'Catalyst/components/BaseInput';
import {baseInputTvProps} from 'Catalyst/components/BaseInput';
import type {HTMLInputAttributes} from 'svelte/elements';
import {type VariantProps, tv} from 'tailwind-variants';
import {default as SearchInput} from './SearchInput.svelte';

export const searchInputTvProps = tv({
  extend: baseInputTvProps,
  slots: {
    inputWrapper: `
      rounded-[--search-input-slots-border-radius]
      pl-[--search-input-slots-padding-left]
      pr-[--search-input-slots-padding-right]
    `,
    input: `
      px-2
    `,
  },
  defaultVariants: {
    size: '40dp',
    disabled: false,
    invalid: false,
  },
});

export type SearchInputTvProps = VariantProps<typeof baseInputTvProps>;

export type SearchInputOwnProps = Pick<BaseInputOwnProps, 'inputTestId'>;

export type SearchInputProps = Omit<HTMLInputAttributes, 'size'> &
  SearchInputTvProps &
  SearchInputOwnProps &
  Class;

export {SearchInput};
