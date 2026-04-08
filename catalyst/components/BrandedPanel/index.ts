import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';

import type {Class} from 'Catalyst/class';

export const brandedPanelTvProps = tv({
  slots: {
    base: `
      w-[26rem]
      max-[416px]:w-screen
      shadow-md
      rounded-2xl
    `,
    header: `
      bg-[--palettes-neutral-0]
      border
      !border-[--palettes-neutral-100]
      rounded-t-2xl
      h-[5.5rem]
      px-[2.5rem]
      flex
      justify-center
      items-center
    `,
    headerContent: `
      max-w-[20rem]
      max-h-[2.5rem]
      text-xl
      font-medium
      text-[--palettes-neutral-750]
    `,
    content: `
      bg-[--palettes-neutral-0]
      border
      !border-[--palettes-neutral-100]
      rounded-b-2xl
      p-[2.5rem]
      text-[--palettes-neutral-800]
    `,
    poweredBy: `
      flex
      justify-center
      h-[1.75rem]
      w-auto
      mt-[1.5rem]
    `,
  },
  variants: {
    hideHeader: {
      true: {
        content: `
          rounded-t-2xl
        `,
        header: `
          hidden
        `,
      },
    },
  },
});

export type BrandedPanelTvProps = VariantProps<typeof brandedPanelTvProps>;

export type BrandedPanelOwnProps = {
  showPoweredByDealmaker: boolean;
};

export type BrandedPanelProps = BrandedPanelTvProps &
  BrandedPanelOwnProps &
  Class;

export {default as BrandedPanel} from './BrandedPanel.svelte';
