import {type ButtonGroup} from 'flowbite-svelte';
import {type VariantProps, tv} from 'tailwind-variants';
import {type ComponentProps} from 'svelte';
import {type Class} from 'Catalyst/class';
import {default as Pagination} from './Pagination.svelte';
import {
  paginationSlotsBaseResizingH,
  paginationSlotsBaseResizingW,
} from 'Catalyst/tokens/output/pagination/pagination';

export const paginationTvProps = tv({
  slots: {
    base: `
      layout-[--pagination-slots-base-layout]
      ${paginationSlotsBaseResizingH}
      ${paginationSlotsBaseResizingW}
      rounded-[--pagination-item-variants-sequence-first-item-base-border-radius-l]
      rounded-[--pagination-item-variants-sequence-first-item-base-border-radius-l]
      shadow-none
    `,
    divide: `
      bg-[--pagination-slots-divide-bg-color]
      w-[--pagination-slots-divide-width]
    `,
  },
});

export type PaginationTvProps = VariantProps<typeof paginationTvProps>;

export type PaginationOwnProps = {
  pagesCount: number;
  currentPage: number;
};

export type PaginationProps = ComponentProps<ButtonGroup> &
  PaginationTvProps &
  PaginationOwnProps &
  Class;

export {Pagination};
