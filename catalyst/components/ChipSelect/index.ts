import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {default as ChipSelect} from './ChipSelect.svelte';
import type {Option} from '../SelectInput';

export const chipSelectTvProps = tv({
  slots: {
    trigger: `
      [font:--font-size-text-2xs]
      text-[--palettes-neutral-700]
      !leading-3
      flexitems-center
      border
      border-solid
      border-[--palettes-neutral-100]
      bg-[--palettes-neutral-0]
      rounded-full
      px-[--spacing-4]
      py-[--spacing-2]
      gap-[--spacing-2]
      flex
      items-center
      `,
  },
  variants: {
    disabled: {
      true: {
        trigger: `
          bg-[--palettes-neutral-25]
          text-[--palettes-neutral-300]
          cursor-not-allowed
        `,
      },
      false: {
        trigger: `
          hover:bg-[--palettes-neutral-25]
          focus:bg-[--palettes-neutral-25]
          active:bg-[--palettes-neutral-50]
          focus-visible:outline 
          focus-visible:outline-offset-[-1px]
          focus-visible:outline-[2px]
          focus-visible:outline-[color:var(--palettes-brand-color-250)]
        `,
      },
    },
  },
});

type ChipSelectOwnProps = {
  options: Option[];
  value?: Option | null;
  disabled?: boolean;
};

export type ChipSelectProps = VariantProps<typeof chipSelectTvProps> &
  ChipSelectOwnProps;

export {ChipSelect};
