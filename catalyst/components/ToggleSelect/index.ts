import {type ButtonGroup} from 'flowbite-svelte';
import {type VariantProps, tv} from 'tailwind-variants';
import {type ComponentProps} from 'svelte';
import {type Class} from 'Catalyst/class';
import {
  toggleSelectSlotsBaseLayout,
  toggleSelectSlotsBaseResizingH,
  toggleSelectSlotsBaseResizingW,
} from 'Catalyst/tokens/output/toggle-select/toggle-select';
import {default as ToggleSelect} from './ToggleSelect.svelte';

export const toggleSelectTvProps = tv({
  slots: {
    base: `
      ${toggleSelectSlotsBaseLayout}
      ${toggleSelectSlotsBaseResizingH}
      ${toggleSelectSlotsBaseResizingW}
      !border
      !overflow-hidden
      !shadow-none
      !border-[--toggle-slots-base-outline-color]
      !rounded-l-[--toggle-variants-sequence-first-item-base-border-radius-l]
      !rounded-r-[--toggle-variants-sequence-last-item-base-border-radius-r]
    `,
    option: `
      border-0
      first:!border-0
      !border-l
      !border-solid
      cursor-pointer
      !m-0
      !border-l-[--toggle-select-slots-divide-bg-color]
      text-[--toggle-slots-label-color]
      *:font-[--badge-slots-label-font-weight]
      focus-visible:outline-none
      focus-within:ring-0
      bg-[--toggle-slots-base-bg-color]
      hover:bg-[--toggle-variants-state-hover-base-bg-color]
      focus:bg-[--toggle-variants-state-focus-base-bg-color]
      active:bg-[--toggle-variants-state-active-base-bg-color]
    `,
  },
  variants: {
    size: {
      '32dp': {
        base: 'h-[--toggle-variants-size-32dp-base-height]',
        option: `
          px-[--toggle-variants-size-32dp-base-px]
          [font:--toggle-variants-size-32dp-label-typography]
          [line-height:0.75rem]
        `,
      },
      '40dp': {
        base: 'h-[--toggle-variants-size-40dp-base-height]',
        option: `
          px-[--toggle-variants-size-40dp-base-px]
          [font:--toggle-variants-size-40dp-label-typography]
          [line-height:0.875rem]
        `,
      },
      '56dp': {
        base: 'h-[--toggle-variants-size-56dp-base-height]',
        option: `
          px-[--toggle-variants-size-56dp-base-px]
          [font:--toggle-variants-size-56dp-label-typography]
          [line-height:1.125rem]
        `,
      },
    },
  },
  defaultVariants: {
    size: '32dp',
  },
});

export type ToggleSelectTvProps = VariantProps<typeof toggleSelectTvProps>;

export type ToggleSelectOwnProps = {
  name: string;
  options: {
    label: string;
    value: string;
  }[];
  value: string;
};

export type ToggleSelectProps = Omit<ComponentProps<ButtonGroup>, 'size'> &
  ToggleSelectTvProps &
  ToggleSelectOwnProps &
  Class;

export {ToggleSelect};
