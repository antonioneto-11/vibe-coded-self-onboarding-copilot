import {tv} from 'tailwind-variants';
import type {VariantProps} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {default as DateRangePicker} from './DateRangePicker.svelte';

export const dateRangePickerTvProps = tv({
  slots: {
    base: `
      flex
      flex-col
      bg-[--date-range-picker-slots-base-bg-color]
      rounded-[--date-range-picker-slots-base-border-radius]
      gap-[--date-range-picker-slots-base-item-spacing]
      py-[--date-range-picker-slots-base-py]
      px-[--date-range-picker-slots-base-px]
      w-fit
    `,
    headerActions: `
      flex
      flex-row
      items-center
      justify-between
    `,
    monthYearLabel: `
      text-[--date-range-picker-slots-month-year-label-color]
      font-[--date-range-picker-slots-month-year-label-font-weight]
    `,
    dateGrid: `
      flex
      flex-col
      gap-[--date-range-picker-slots-base-item-spacing]
    `,
    gridHeaderRow: `
      flex
      flex-row
      gap-[--date-range-picker-slots-base-item-spacing]
    `,
    gridHeader: `
      flex
      flex-row
      h-[--date-range-picker-slots-grid-header-height]
      w-[--date-range-picker-slots-grid-header-width]
      items-center
      justify-center
    `,
    gridHeaderLabel: `
      text-[--date-range-picker-slots-grid-header-label-color]
      [font:--date-range-picker-slots-grid-header-label-typography]
      text-center
      !font-[--date-range-picker-slots-grid-header-label-font-weight]
    `,
    gridRow: `
      flex
      flex-row
      gap-[--date-range-picker-slots-base-item-spacing]
    `,
  },
  variants: {
    shadow: {
      true: {
        base: 'shadow-[--date-range-picker-slots-base-box-shadow]',
      },
    },
  },
  defaultVariants: {
    shadow: null,
  },
});

export type DateRangePickerTvProps = VariantProps<
  typeof dateRangePickerTvProps
>;

export type DateRangePickerOwnProps = Partial<{
  startDate: string;
  endDate: string;
  isOpen: boolean;
  outsideClose: boolean;
  maxValue: string;
  sharp: boolean;
  shadow: boolean;
}>;

export type DateRangePickerProps = DateRangePickerTvProps &
  DateRangePickerOwnProps &
  Class;

export {DateRangePicker};
