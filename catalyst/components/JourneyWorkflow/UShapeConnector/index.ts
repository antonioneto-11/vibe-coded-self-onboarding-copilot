import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';

export const uShapeConnectorTvProps = tv({
  slots: {
    base: `
      relative
      border-dashed
      border-t-0
      border-l-2
      border-b-2
      border-r-2
      border-[var(--palettes-neutral-500,#64748b)]
      rounded-b-2xl
      my-0
      w-20
      h-24
      right-9
    `,
    dot: `
      absolute
      right-[-0.09rem]
      w-[0.438rem]
      h-[0.438rem]
      rounded-full
      bg-[var(--palettes-neutral-500,#64748b)]
      translate-x-[0.188rem]
    `,
    arrowHead: `
      absolute
      top-[-0.06rem]
      left-[-0.09rem]
      w-0
      h-0
      border-t-[0.438rem]
      border-t-transparent
      border-b-[0.438rem]
      border-b-transparent
      border-l-[0.438rem]
      border-l-[var(--palettes-neutral-500,#64748b)]
      rotate-[-90deg]
      -translate-x-[0.188rem]
      -translate-y-[0.188rem]
    `,
    waitNodeWrapper: `
      relative
      top-1/2
      left-1/2
      -translate-y-1/2
      translate-x-[0.188rem]
    `,
  },
  variants: {},
  defaultVariants: {
    type: 'start',
  },
});

export type UShapeConnectorTvProps = VariantProps<
  typeof uShapeConnectorTvProps
>;

export {default as UShapeConnector} from './UShapeConnector.svelte';
