import {type ButtonGroup} from 'flowbite-svelte';
import {type VariantProps, tv} from 'tailwind-variants';
import {type ComponentProps} from 'svelte';
import {type Class} from 'Catalyst/class';
import {default as PaginationButton} from './PaginationButton.svelte';
import {
  paginationItemSlotsBaseResizingH,
  paginationItemSlotsBaseResizingW,
} from 'Catalyst/tokens/output/pagination/pagination-item';

export const paginationButtonTvProps = tv({
  slots: {
    base: `
      ${paginationItemSlotsBaseResizingH}
      ${paginationItemSlotsBaseResizingW}
      h-[--pagination-item-slots-base-height]
      border-[--pagination-item-slots-border-color]
      text-center
      [font:--pagination-item-slots-label-typography]
      outline-none
      focus:ring-0
      bg-[--pagination-item-slots-base-bg-color]
      text-[--pagination-item-slots-label-color]
      p-[--pagination-item-slots-base-px]
      hover:bg-[--pagination-item-variants-state-hover-base-bg-color]
      active:bg-[--pagination-item-variants-state-active-base-bg-color]
      focus:bg-[--pagination-item-variants-state-focus-base-bg-color]
    `,
  },
  variants: {
    disabled: {
      true: {
        base: `
          bg-[--pagination-item-variants-state-disabled-base-bg-color]
          text-[--pagination-item-variants-state-disabled-icon-color]
        `,
      },
    },
    selected: {
      true: {
        base: `
          bg-[--pagination-item-variants-state-active-base-bg-color]
          text-[--pagination-item-variants-state-active-icon-color]
        `,
      },
    },
    type: {
      default: {
        base: `
          border-x-[length:--pagination-item-slots-base-border-x]
          border-y-[length:--pagination-item-slots-base-border-y]
          rounded-[--pagination-item-slots-base-border-radius]
        `,
      },
      arrowLeft: {
        base: `
          border-l-[length:--pagination-item-variants-sequence-first-item-border-l]
          border-r-[length:--pagination-item-slots-base-border-x]
          rounded-tl-[--pagination-item-variants-sequence-first-item-base-border-radius-l]
          rounded-bl-[--pagination-item-variants-sequence-first-item-base-border-radius-l]
          pr-[--pagination-item-variants-sequence-first-item-pr]
          pl-[--pagination-item-slots-base-px]
        `,
      },
      arrowRight: {
        base: `
          border-l-[length:--pagination-item-slots-base-border-x]
          border-r-[length:--pagination-item-variants-sequence-last-item-border-r]
          rounded-tr-[--pagination-item-variants-sequence-last-item-base-border-radius-r]
          rounded-br-[--pagination-item-variants-sequence-last-item-base-border-radius-r]
          pl-[--pagination-item-variants-sequence-last-item-pl]
          pr-[--pagination-item-slots-base-px]
        `,
      },
      placeholder: {
        base: `
          border-x-[length:--pagination-item-slots-base-border-x]
          border-y-[length:--pagination-item-slots-base-border-y]
          rounded-[--pagination-item-slots-base-border-radius]
          cursor-default
          hover:bg-[--pagination-item-slots-base-bg-color]
          active:bg-[--pagination-item-slots-base-bg-color]
          focus:bg-[--pagination-item-slots-base-bg-color]
        `,
      },
    },
  },
});

export type PaginationButtonTvProps = VariantProps<
  typeof paginationButtonTvProps
>;

export type PaginationButtonProps = ComponentProps<ButtonGroup> &
  PaginationButtonTvProps &
  Class;

export {PaginationButton};
