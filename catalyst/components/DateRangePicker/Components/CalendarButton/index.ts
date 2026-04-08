import {tv} from 'tailwind-variants';
import type {VariantProps} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {default as CalendarButton} from './CalendarButton.svelte';

export const calendarButtonTvProps = tv({
  slots: {
    base: `
      flex
      h-[--cal-button-slots-base-height]
      w-[--cal-button-slots-base-width]
      items-center
      justify-center
      rounded-[--cal-button-slots-base-border-radius]
      focus:outline-none
      data-[outside-month]:pointer-events-none
      data-[outside-month]:cursor-default
      data-[outside-month]:opacity-0
      data-[outside-month]:bg-transparent
      data-[outside-visible-months]:pointer-events-none
      data-[outside-visible-months]:cursor-default
      data-[outside-visible-months]:opacity-0
      data-[outside-visible-months]:bg-transparent
    `,
    label: `
      text-[--cal-button-slots-base-color-default]
      font-[--cal-button-slots-label-font-weight]
      [font:--cal-button-slots-label-typography]
    `,
  },
  variants: {
    state: {
      default: {
        base: `
          bg-[--cal-button-slots-base-bg-color-default]
          hover:bg-[--cal-button-slots-base-bg-color-hover]
          active:bg-[--cal-button-slots-base-bg-color-active]
        `,
        label: `
          text-[--cal-button-slots-base-color-default]
        `,
      },
      selected: {
        base: `
          bg-[--cal-button-slots-base-bg-color-selected]
        `,
        label: `
          text-[--cal-button-slots-base-color-selected]
        `,
      },
      inRange: {
        base: `
          bg-[--cal-button-slots-base-bg-color-in-range]
        `,
      },
      today: {
        base: `
          border
          bg-[--cal-button-slots-base-bg-color-current-date]
          !border-[--cal-button-slots-base-outline-color]
          ![border-width:--cal-button-slots-base-outline-width]
          hover:bg-[--cal-button-slots-base-bg-color-hover]
          active:bg-[--cal-button-slots-base-bg-color-active]
        `,
      },
      disabled: {
        base: `
          cursor-not-allowed
        `,
        label: `
          text-gray-300
        `,
      },
    },
  },
  defaultVariants: {
    state: 'default',
  },
});

export type CalendarButtonTvProps = VariantProps<typeof calendarButtonTvProps>;

export type CalendarButtonOwnProps = Partial<{
  day: number;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  meltCell: any;
}>;

export type CalendarButtonProps = CalendarButtonTvProps &
  CalendarButtonOwnProps &
  Class;

export {CalendarButton};
