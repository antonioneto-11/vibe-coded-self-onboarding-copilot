import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';

export const nodeConnectorTvProps = tv({
  slots: {
    base: `
      relative
      w-[0.063rem]
      h-[2rem]
      bg-[var(--palettes-neutral-500)]
    `,
  },
  variants: {
    type: {
      start: {
        base: `
          before:content-['']
          before:absolute
          before:top-0
          before:right-0
          before:w-[0.438rem]
          before:h-[0.438rem]
          before:rounded-full
          before:bg-[var(--palettes-neutral-500)]
          before:translate-x-[0.188rem]
        `,
      },
      end: {
        base: `
          after:content-['']
          after:absolute
          after:bottom-0
          after:right-0
          after:w-0
          after:h-0
          after:border-t-[0.438rem]
          after:border-t-transparent
          after:border-b-[0.438rem]
          after:border-b-transparent
          after:border-l-[0.438rem]
          after:border-l-[var(--palettes-neutral-500)]
          after:rotate-90
          after:translate-x-[0.188rem]
          after:translate-y-[0.188rem]
        `,
      },
    },
  },
  defaultVariants: {
    type: 'start',
  },
});

export type NodeConnectorTvProps = VariantProps<typeof nodeConnectorTvProps>;

export {default as NodeConnector} from './NodeConnector.svelte';
