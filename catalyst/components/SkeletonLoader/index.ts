import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {default as SkeletonLoader} from './SkeletonLoader.svelte';

export const skeletonLoaderTvProps = tv({
  slots: {
    base: `
      w-full
      h-3.5
      bg-[--palettes-neutral-200]
      rounded
      animate-pulse
    `,
  },
});

export type SkeletonLoaderTvProps = VariantProps<typeof skeletonLoaderTvProps>;

export type SkeletonLoaderProps = SkeletonLoaderTvProps & Class;

export {SkeletonLoader};
