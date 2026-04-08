import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {default as CarouselCard} from './CarouselCard.svelte';

export const carouselCardTvProps = tv({
  slots: {
    base: `
      overflow-hidden
      flex-[0_0_50%] 
      min-w-[var(--min-card-width)]
      max-w-[var(--max-card-width)]
      first-of-type:ml-[calc(50%-min(25%,calc(var(--max-card-width)/2)))] 
      last-of-type:mr-[calc(50%-min(25%,calc(var(--max-card-width)/2)))] 
      bg-[var(--carousel-card-slots-base-bg-color)]
      border-[length:var(--carousel-card-slots-base-border)]
      border-[var(--carousel-card-slots-base-outline-color)]
      rounded-[var(--carousel-card-slots-base-border-radius)]
      select-none
    `,
  },
  variants: {
    selected: {
      true: {
        base: `
        `,
      },
    },
    satisfiedIndex: {
      true: {
        base: `
        `,
      },
    },
    highlightCard: {
      true: {
        base: ` 
        hover:scale-105
        hover:bg-[var(--palettes-neutral-25)]
        hover:border-[var(--palettes-neutral-300)]
        active:scale-100
        active:bg-[var(--palettes-neutral-50)]
        cursor-pointer
        transition-all
        duration-100 
        ease-in-out
        `,
      },
    },
  },
  defaultVariants: {},
  compoundVariants: [
    {
      highlightCard: true,
      satisfiedIndex: true,
      class: {
        base: `
          shadow-[var(--box-shadow-shadow-2xl)]
          border-2
          hover:scale-100
          hover:border-[var(--carousel-card-variants-state-selected-outline-color)]
          border-[var(--carousel-card-variants-state-selected-outline-color)]
          active:bg-inherit
          hover:bg-inherit
          transition-all
          duration-100 
          ease-in-out
        `,
      },
    },
    {
      highlightCard: false,
      selected: true,
      class: {
        base: `
        border-[var(--carousel-card-variants-state-selected-outline-color)]
        `,
      },
    },
  ],
});

export type CarouselCardTvProps = VariantProps<typeof carouselCardTvProps>;

export type CarouselCardProps = Omit<
  HTMLDivElement,
  'role' | 'tabindex' | 'aria-checked' | 'class'
> & {
  highlightCard: boolean;
};

export {CarouselCard};
