import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {default as SteppedNavigation} from './SteppedNavigation.svelte';
import type {Class} from 'Catalyst/class';

export const steppedNavigationTvProps = tv({
  slots: {
    container: `
      justify-between
      list-none
      flex
      bg-[--palettes-neutral-0]
      w-full
      h-[2.625rem]
      rounded-t-2xl
      border-[--palettes-neutral-50]
      rounded-b-none
      top-0
      py-[0.875rem]
      px-8
      z-40
    `,
    step: `
      rounded-full
      p-1.5
      bg-[--palettes-neutral-50]
      w-[3.25rem]
      h-[3.25rem]
      text-center
    `,
    button: `
      rounded-full
      w-[--spacing-10]
      h-[--spacing-10]
      bg-[--palettes-neutral-0]
      border-none
      text-[--palettes-neutral-800]
      font-[--font-size-text-base]
      flex
      items-center
      justify-center
      hover:text-[--palettes-neutral-0]
      focus:text-[--palettes-neutral-0]
      disabled:text-[--palettes-neutral-300]
      disabled:bg-[--palettes-neutral-100]
    `,
  },
  variants: {
    expanded: {
      true: {
        container: `
          h-[5.25rem]
          rounded-t-none
          rounded-b-2xl
          border-b-2
          border-r-2
          border-l-2
          border-t-none
        `,
      },
      false: {
        container: `
          border-t-2
          border-r-2
          border-l-2
        `,
      },
    },
    active: {
      true: {
        button: `
          bg-[--palettes-brand-color-400]
          text-[--palettes-neutral-0]
        `,
      },
    },
    disabled: {
      true: {
        button: `
        cursor-not-allowed
        `,
      },
    },
    locked: {
      true: {
        button: `
        cursor-default
        `,
      },
    },
  },
});

export type SteppedNavigationTVProps = VariantProps<
  typeof steppedNavigationTvProps
>;

export type SteppedNavigationOwnProps = Partial<{
  steps: number;
  activeStep: number;
}>;

export type SteppedNavigationProps = SteppedNavigationTVProps &
  SteppedNavigationOwnProps &
  Class;

export {SteppedNavigation};
