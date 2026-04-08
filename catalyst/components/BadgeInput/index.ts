import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {default as BadgeInput} from './BadgeInput.svelte';
import type {BaseInputProps} from 'Catalyst/components/BaseInput';
import {baseInputTvProps} from 'Catalyst/components/BaseInput';
import {
  badgeInputSlotsInputSlotResizingW,
  badgeInputSlotsInputSlotResizingH,
  badgeInputSlotsInputSlotLayout,
  badgeInputSlotsSufixSlotResizingW,
  badgeInputSlotsSufixSlotResizingH,
} from 'Catalyst/tokens/output/badge-input';

export const badgeInputTvProps = tv({
  extend: baseInputTvProps,
  slots: {
    badgeInputWrapper: `
      inline-block
      flex
      flex-wrap
      items-center
      px-2
    `,
    input: `
      [resizing-w:${badgeInputSlotsInputSlotResizingW}]
      [resizing-h:${badgeInputSlotsInputSlotResizingH}]
      [layout:${badgeInputSlotsInputSlotLayout}]
      gap-[--badge-input-slots-base-item-spacing]
      px-2
      flex-1
    `,
    suffix: `
      [resizing-w:${badgeInputSlotsSufixSlotResizingW}]
      [resizing-h:${badgeInputSlotsSufixSlotResizingH}]
      px-1
    `,
  },
});

export type BadgeInputTvProps = typeof badgeInputTvProps;

export type BadgeInputOwnProps = Partial<{
  values: string[];
}>;

export type BadgeInputProps = BaseInputProps & BadgeInputOwnProps & Class;

export {BadgeInput};
