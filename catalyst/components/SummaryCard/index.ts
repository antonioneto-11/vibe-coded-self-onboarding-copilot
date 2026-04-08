import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {default as SummaryCard} from './SummaryCard.svelte';

export const summaryCardTvProps = tv({
  slots: {
    base: `
      flex
      flex-col
      gap-2
    `,
    title: `
      text-sm
      font-medium
      text-[--palettes-neutral-500]
    `,
    valueContainer: `
      flex
      flex-wrap
      items-baseline
      gap-1.5
    `,
    value: `
      text-lg
      font-semibold
      text-[--palettes-neutral-700]
    `,
    valueLabel: `
      text-lg
      font-base
      text-[--palettes-neutral-600]
    `,
    annotations: `
      text-sm
      text-[--palettes-neutral-500]
    `,
    priorityBadge: `
      inline-flex
      items-center
      gap-1.5
      px-3
      py-1.5
      rounded-full
      text-sm
      font-medium
      w-fit
    `,
  },
});

export type SummaryCardTvProps = VariantProps<typeof summaryCardTvProps>;

export type SummaryCardProps = {
  /** Card title/category */
  title: string;
  /** Primary value */
  value: string;
  /** Label for the count (e.g., "Investors", "Wire") */
  valueLabel: string;
  /** Annotations - displayed as secondary info separated by dots */
  annotations?: string[];
  /** Priority level */
  priority?: 'high' | 'medium' | 'low';
  /** Optional click handler for card interactivity */
  onClick?: () => void;
  /** Optional link to url */
  href?: string;
} & Class;

export {SummaryCard};
