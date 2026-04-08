import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {default as Timeline} from './Timeline.svelte';
import type {BadgeProps} from '../Badge';

export type TimelineItem = {
  title: string;
  date: string;
  time: string;
  badgeLabel?: string;
  badgeSemantic?: BadgeProps['semantic'];
  badgeTooltip?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  [key: string]: any;
};

export const timelineTvProps = tv({
  slots: {
    base: `
      w-full
      flex
      flex-col
      justify-center
    `,
    item: `
      flex
      flex-row
      gap-4
    `,
    title: `
      [color:#344054]
      text-sm
      font-semibold
      leading-[1.15rem]
    `,
    time: `
      [color:#667085]
      text-xs
      leading-5
    `,
    date: `
      [color:#475467]
      text-xs
      font-medium
      leading-5
    `,
    connector: `
      w-[2px]
      h-full
      bg-[#DCDFEA]
    `,
  },
});

export type TimelineOwnProps = Partial<{
  items: TimelineItem[];
  position: 'right';
}>;

export type TimelineProps = TimelineOwnProps & Class;

export {Timeline};
