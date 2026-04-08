import {type VariantProps, tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {default as TemplateTile} from './TemplateTile.svelte';
import {writable} from 'svelte/store';

export const templateTileTvProps = tv({
  slots: {
    // Container
    base: `
      group
      w-[--template-tile-slots-content-width]
      overflow-hidden
      border
      border-[--template-tile-slots-base-border-color]
      bg-[--template-tile-slots-base-bg-color]
      rounded-[--template-tile-slots-base-border-radius]
      relative
    `,
    content: `
      h-[--template-tile-slots-content-height]
      overflow-hidden
    `,
    title: `
      border-t
      border-t-[--template-tile-slots-divide-color]
      px-[--template-tile-slots-title-wrapper-px]
      py-[--template-tile-slots-title-wrapper-py]
      *:font-[--template-tile-slots-title-font-weight]
      text-[--template-tile-slots-title-color]
      [font:--template-tile-slots-title-typography]
      truncate
    `,

    // Empty state
    emptyState: `
      h-full
      layout-col
      items-center
      justify-center
      text-center
      px-[--template-tile-slots-empty-state-px]
      gap-[--template-tile-slots-empty-state-item-spacing]
    `,
    emptyIcon: `
      text-[--template-tile-slots-empty-icon-color]
    `,
    emptyTitle: `
      *:font-[--template-tile-slots-empty-title-font-weight]
      [font:--template-tile-slots-empty-title-typography]
      text-[--template-tile-slots-empty-title-color]
    `,
    emptyDescription: `
      text-[--template-tile-slots-empty-description-color]
      text-sm
    `,

    // Hover actions
    hoverActions: `
      hidden
      px-[--template-tile-slots-hover-actions-px]
      gap-[--template-tile-slots-hover-actions-item-spacing]
      bg-[--template-tile-slots-hover-actions-bg-color]
      w-full
      h-full
      top-0
      left-0
      items-center
      justify-center
      group-hover:flex
      group-hover:absolute
    `,
  },
});

export type TemplateTileTvProps = VariantProps<typeof templateTileTvProps>;

export type TemplateTileOwnProps = {
  id: string;
  title?: string;
};

export type TemplateTileProps = TemplateTileTvProps &
  TemplateTileOwnProps &
  Class;

export {TemplateTile};

export const buildYourOwnTileLabels = writable<{
  title: string;
  subtitle: string;
}>({
  title: 'Build your own design',
  subtitle: 'Design the way your campaign’s landing page looks.',
});
