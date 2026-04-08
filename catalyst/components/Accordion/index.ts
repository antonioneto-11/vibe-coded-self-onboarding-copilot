import {type VariantProps, tv} from 'tailwind-variants';
import {default as Accordion} from './Accordion.svelte';

export const accordionTvProps = tv({
  slots: {
    container: `
      bg-[--palettes-neutral-0]
      rounded-2xl
      cursor-pointer
      text-[--palettes-neutral-800]
      scroll-mt-[6.25rem]
    `,
    header: `
      flex
      gap-[--spacing-4]
      p-6
    `,
    step: `
      flex
      items-center
      justify-center
      rounded-full
      w-[--spacing-10]
      h-[--spacing-10]
      min-w-[--spacing-10]
      bg-[--palettes-neutral-0]
      outline
      outline-[--palettes-neutral-50]
      outline-[0.375rem]
      text-base
      text-[--palettes-neutral-800]
    `,
    infoWrapper: `
      flex
      flex-col
      flex-1
      overflow-hidden
    `,
    title: `
      text-lg
      mt-1.5
      flex
      justify-between
      font-medium
    `,
    summary: `
    `,
    arrow: `
      w-[--spacing-6]
      text-[--palettes-neutral-300]
      flex
      items-center
      justify-center
    `,
    content: `
      pl-6
      pr-6
      pb-6
    `,
  },
  variants: {
    completed: {
      true: {
        step: `
          bg-[--palettes-brand-color-400]
          text-[--palettes-neutral-0]
        `,
      },
    },
    active: {
      true: {
        container: `
          cursor-default
        `,
        step: `
          bg-[--palettes-brand-color-400]
          text-[--palettes-neutral-0]
        `,
      },
    },
    locked: {
      true: {
        container: `
          cursor-default
        `,
      },
    },
    disabled: {
      true: {
        container: `
          bg-[--palettes-neutral-25]
          cursor-not-allowed
        `,
        step: `
          bg-[--palettes-neutral-100]
          text-[--palettes-neutral-300]
        `,
        title: `
          text-[--palettes-neutral-300]
        `,
        summary: `
          opacity-50
          pointer-events-none
        `,
        content: `
          opacity-50
          pointer-events-none
        `,
      },
    },
  },
});

export type AccordionTvProps = VariantProps<typeof accordionTvProps>;

export type AccordionOwnProps = {
  step: number;
  completed: boolean;
  active: boolean;
  locked: boolean;
  disabled: boolean;
  onSelect: () => void;
};

export type AccordionProps = AccordionTvProps & AccordionOwnProps;

export {Accordion};
