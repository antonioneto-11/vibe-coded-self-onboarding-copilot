import type {Popover as PopoverPrimitive} from 'flowbite-svelte';
import type {ComponentProps} from 'svelte';
import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import type {BadgeProps} from 'Catalyst/components/Badge';
import {
  popoverSlotsBaseLayout,
  popoverSlotsBaseResizingH,
  popoverSlotsBaseResizingW,
  popoverSlotsHeaderLayout,
  popoverSlotsHeaderResizingH,
  popoverSlotsHeaderResizingW,
  popoverSlotsHeaderTextOverflow,
  popoverSlotsLabelResizingH,
  popoverSlotsLabelResizingW,
  popoverSlotsLabelTextOverflow,
} from 'Catalyst/tokens/output/popover';
import {default as Popover} from './Popover.svelte';

export const popoverTvProps = tv({
  slots: {
    base: `
      ${popoverSlotsBaseLayout}
      ${popoverSlotsBaseResizingH}
      ${popoverSlotsBaseResizingW}
      rounded-[--popover-slots-base-border-radius]
      border-[--popover-slots-base-stroke]
      bg-[--popover-slots-base-surface]
      shadow-[--popover-slots-base-box-shadow]
    `,
    header: `
      ${popoverSlotsHeaderLayout}
      ${popoverSlotsHeaderResizingH}
      ${popoverSlotsHeaderResizingW}
      ${popoverSlotsHeaderTextOverflow}
      rounded-t-[--popover-slots-base-border-radius]
      space-x-[--popover-slots-header-item-spacing]
      bg-[--popover-slots-header-surface]
      px-[--popover-slots-header-px]
      py-[--popover-slots-header-py]
    `,
    label: `
      ${popoverSlotsLabelTextOverflow}
      ${popoverSlotsLabelResizingH}
      ${popoverSlotsLabelResizingW}
      text-[--popover-slots-label-color]
      [font:--popover-slots-label-typography]
      *:font-[--popover-slots-label-font-weight]
    `,
  },
});

export type PopoverPrimitiveProps = ComponentProps<PopoverPrimitive>;

export type PopoverTVProps = VariantProps<typeof popoverTvProps>;

export type PopoverOwnProps = Partial<{
  badgeLabel: string;
  badgeSemantic: BadgeProps['semantic'];
  header: PopoverPrimitiveProps['title'];
  onClose: BadgeProps['onClose'];
}>;

export type PopoverProps = Omit<PopoverPrimitiveProps, 'offset' | 'title'> &
  PopoverTVProps &
  PopoverOwnProps &
  Class;

export {Popover};

export const DEFAULT_ARROW_SIZE = 6.365;
export const ONE_REM_IN_PX = 16;
