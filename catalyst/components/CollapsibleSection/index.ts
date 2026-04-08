import {tv} from 'tailwind-variants';

export const collapsibleSectionTvProps = tv({
  slots: {
    container: `
      bg-[--palettes-brand-color-25]
      rounded-2xl
      cursor-pointer
    `,
    header: `
      p-[--spacing-4]
      pl-[--spacing-3]
      flex
      justify-between
      items-center
      gap-[--spacing-2]
    `,
    title: `
      text-[--palettes-brand-color-600]
      font-medium
      text-sm
    `,
    arrow: `
      text-[--palettes-brand-color-600]
    `,
    body: `
      p-[--spacing-4]
      pt-0
      text-xs
    `,
  },
});

export {default as CollapsibleSection} from './CollapsibleSection.svelte';
export {default as CollapsibleSectionItem} from './CollapsibleSectionItem.svelte';
