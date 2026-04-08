import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {default as Card} from './Card.svelte';
import type {Class} from 'Catalyst/class';
import {
  cardSlotsBaseResizingW,
  cardSlotsBaseResizingH,
} from 'Catalyst/tokens/output/card';

export const cardTvProps = tv({
  slots: {
    base: `
      ${cardSlotsBaseResizingW}
      ${cardSlotsBaseResizingH}
      rounded-[--card-slots-base-border-radius]
      bg-[--card-slots-base-bg-color]
      layout-[--card-slots-base-layout]
      transition-shadow
      duration-200
      block
    `,
  },
  variants: {
    fullWidthContent: {
      false: {
        base: `
        px-[--card-slots-base-px]
        py-[--card-slots-base-py]
        `,
      },
      true: {
        base: `
        px-[--card-variants-full-width-content-true-base-px]
        py-[--card-variants-full-width-content-true-base-py]
        `,
      },
    },
    elevation: {
      0: {
        base: `
          shadow-[--card-variants-elevation-0-base-box-shadow]
        `,
      },
      1: {
        base: `
          shadow-[--card-variants-elevation-1-base-box-shadow]
        `,
      },
    },
    interactive: {
      true: {
        base: `
          text-left
          cursor-pointer
          focus-visible:shadow-[--card-variants-elevation-2-base-box-shadow]
          hover:shadow-[--card-variants-elevation-2-base-box-shadow]
        `,
      },
      false: {},
    },
    background: {
      default: {
        base: `
          outline
          outline-[--card-slots-base-outline-color]
          outline-[length:--card-slots-base-outline-width]
        `,
      },
      promoBrand: {
        base: `
          outline-none
          [background-image:linear-gradient(92deg,var(--palettes-brand-color-600)_0.22%,var(--palettes-brand-color-450)_49.04%,var(--palettes-brand-color-550)_99.78%)]
        `,
      },
    },
  },
  compoundVariants: [
    {
      interactive: true,
      elevation: 1,
      class: {
        base: `
          hover:shadow-[--card-variants-elevation-3-base-box-shadow]
          focus-visible:shadow-[--card-variants-elevation-3-base-box-shadow]
        `,
      },
    },
  ],
  defaultVariants: {
    elevation: 0,
    fullWidthContent: false,
    interactive: false,
    background: 'default',
  },
});

export type CardTvProps = VariantProps<typeof cardTvProps>;

export type CardProps = CardTvProps &
  Class & {
    /** Optional click handler for card interactivity */
    onClick?: (event: MouseEvent | KeyboardEvent) => void;
    /** Optional link URL - renders the card as an anchor element */
    href?: string;
  };

export {Card};
