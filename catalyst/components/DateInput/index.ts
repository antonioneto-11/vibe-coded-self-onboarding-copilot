import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {baseInputTvProps} from '../BaseInput';
import type {Class} from 'Catalyst/class';
import type {HTMLInputAttributes} from 'svelte/elements';
import type {DateValue} from '@internationalized/date';

export const dateInputTvProps = tv({
  extend: baseInputTvProps,
  slots: {
    label: '',
    segments: `flex w-full h-[--base-input-variants-size-40dp-base-height] 
    px-[calc(var(--base-input-slots-base-px)-4px)] 
    items-center
    text-[--base-input-slots-input-value-color]
    [font:--base-input-slots-input-value-typography]
    font-[--base-input-slots-input-value-font-weight]
    focus:ring-offset-0
    focus:ring-0
    border-none
    outline-none
    bg-transparent
    `,
    segment: 'flex items-center p-1',
    segmentValue: 'uppercase',
  },
  variants: {
    size: {
      '40dp': {
        segmentValue: 'pl-[--base-input-slots-base-item-spacing]',
      },
      '56dp': {
        segments: 'h-[--base-input-variants-size-56dp-base-height]',
        segment: `
          [font:--base-input-variants-size-56dp-input-value-typography]
          [font-weight:--base-input-variants-size-56dp-input-value-font-weight]
          placeholder:[font:--base-input-variants-size-56dp-placeholder-typography]
          placeholder:font-[--base-input-variants-size-56dp-placeholder-font-weight]
          pl-[--base-input-variants-size-56dp-base-item-spacing]
        `,
      },
    },
    disabled: {
      true: {
        segments: 'text-[--base-input-variants-disabled-true-label-color]',
      },
    },
    invalid: {
      true: {
        segments:
          'text-[--base-input-variants-state-invalid-input-value-color]',
      },
    },
    forcedFloating: {
      true: {
        segment: 'opacity-100',
      },
    },
  },
  defaultVariants: {
    size: '40dp',
    style: undefined,
  },
  compoundVariants: [],
});

export type DateInputTVProps = VariantProps<typeof dateInputTvProps>;

export type DateInputOwnProps = {
  labelTestId?: string;
  inputTestId?: string;
  labelText: string;
  value?: string;
  /** Format of the date input. Example: 'DD/MM/YYYY'
   * refer to dayjs format for more details
   * https://day.js.org/docs/en/parse/string-format
   */
  format?: string;
  /** Maximum allowed date value. Example: today(getLocalTimeZone()).subtract({years: 18}) for 18+ age validation */
  maxValue?: DateValue;
  /** Minimum allowed date value. Example: today(getLocalTimeZone()).add({years: 18}) for 18+ age validation */
  minValue?: DateValue;
  rootElement?: ParentNode;
};

export type DateInputProps = Omit<HTMLInputAttributes, 'size'> &
  DateInputTVProps &
  DateInputOwnProps &
  Class;

export {default as DateInput} from './DateInput.svelte';
export {default as DateInputV2} from './DateInputV2.svelte';
