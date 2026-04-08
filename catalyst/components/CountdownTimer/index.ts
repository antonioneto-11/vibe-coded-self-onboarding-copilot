import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';

import type {Class} from 'Catalyst/class';

import {default as CountdownTimer} from './CountdownTimer.svelte';

export const countdownTimerTvProps = tv({
  slots: {
    container: 'flex items-center gap-[5px]',
    segment: `
      flex h-[55px] w-[50px] shrink-0 items-center justify-center
      rounded-[8px] border border-solid
      px-3 py-1
    `,
    segmentContent: 'flex flex-col items-center text-center leading-5',
    number: 'font-bold text-[20px] tabular-nums',
    label: 'font-light text-[10px] uppercase',
    separator: 'shrink-0 font-bold text-[20px] leading-5 whitespace-nowrap',
  },
  variants: {
    variant: {
      default: {
        segment: `
          bg-transparent
          !border-[var(--palettes-neutral-700)]
          text-[--palettes-neutral-700]
        `,
        number: 'text-[--palettes-neutral-700]',
        label: 'text-[--palettes-neutral-700]',
        separator: 'text-[--palettes-neutral-700]',
      },
      inverted: {
        segment: `
          [background-color:color-mix(in_oklab,var(--palettes-neutral-0)_5%,transparent)]
          !border-[var(--palettes-neutral-0)]
          text-[--palettes-neutral-0]
        `,
        number: 'text-[--palettes-neutral-0]',
        label: 'text-[--palettes-neutral-0]',
        separator: 'text-[--palettes-neutral-0]',
      },
      brand: {
        segment: `
          [background-color:color-mix(in_oklab,var(--palettes-brand-color-700)_10%,transparent)]
          !border-[var(--palettes-brand-color-700)]
          text-[--palettes-brand-color-700]
        `,
        number: 'text-[--palettes-brand-color-700]',
        label: 'text-[--palettes-brand-color-700]',
        separator: 'text-[--palettes-brand-color-700]',
      },
    },
  },
  defaultVariants: {
    variant: 'default',
  },
});

export type CountdownTimerTvProps = VariantProps<typeof countdownTimerTvProps>;

export type CountdownTimerOwnProps = {
  endAt: string;
};

export type CountdownTimerProps = CountdownTimerTvProps &
  CountdownTimerOwnProps &
  Class;

export {CountdownTimer};
