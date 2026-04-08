import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {default as Carousel} from './Carousel.svelte';
import type {Class} from 'Catalyst/class';
import type {Writable} from 'svelte/store';

export const carouselTvProps = tv({
  slots: {
    base: `
      overflow-x-hidden
      overflow-y-visible
      relative
      pb-[2rem]
      mb-[-2rem]
    `,
    container: `
      flex
      gap-[var(--card-gap,var(--carousel-slots-base-item-spacing))]
      mt-[1rem]
    `,
  },
  variants: {},
  defaultVariants: {},
});

export type CarouselTvProps = VariantProps<typeof carouselTvProps>;

export type CarouselProps = CarouselTvProps &
  Class &
  Omit<HTMLDivElement, 'role'> & {
    selectedIndex: number;
    maxCardWidth?: string;
    minCardWidth?: string;
    buttonsOnEdge?: boolean;
    cardGap?: string;
    satisfiedIndex?: number;
  };

export type CarouselStore = {
  selectedIndex: number;
  cardRegistry: Map<number, number>;
};

export type CarouselContext = {
  store: Writable<CarouselStore>;
  satisfiedIndexStore: Writable<number | undefined>;
  registerCard: () => {cardId: number; index: number};
  unregisterCard: (cardId: number) => void;
  scrollNext: () => void;
  scrollPrev: () => void;
};

export {Carousel};
