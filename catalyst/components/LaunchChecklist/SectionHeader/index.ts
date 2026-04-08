import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {
  sectionHeaderSlotsBaseLayout,
  sectionHeaderSlotsBaseResizingW,
  sectionHeaderSlotsBaseResizingH,
  sectionHeaderSlotsLabelResizingW,
  sectionHeaderSlotsCountResizingW,
  sectionHeaderSlotsCountResizingH,
} from 'Catalyst/tokens/output/launch-checklist/section-header';
import {default as SectionHeader} from './SectionHeader.svelte';

export const sectionHeaderTvProps = tv({
  slots: {
    base: `
      ${sectionHeaderSlotsBaseLayout}
      ${sectionHeaderSlotsBaseResizingW}
      ${sectionHeaderSlotsBaseResizingH}
      relative
      items-center
      bg-[--section-header-slots-base-bg-color-default]
      rounded-[--section-header-slots-base-border-radius]
      overflow-[--section-header-slots-base-text-overflow]
      gap-[--section-header-slots-base-item-spacing]
      px-[--section-header-slots-base-px]
      py-[--section-header-slots-base-py]
      w-[--section-header-slots-base-width]
    `,
    label: `
      ${sectionHeaderSlotsLabelResizingW}
      text-[--section-header-slots-label-color-default]
      [font:--section-header-slots-label-typography]
      font-[--section-header-slots-label-font-weight]
      overflow-[--section-header-slots-label-text-overflow]
    `,
    count: `
      ${sectionHeaderSlotsCountResizingW}
      ${sectionHeaderSlotsCountResizingH}
      bg-[--section-header-slots-count-bg-color]
      [font:--section-header-slots-count-typography]
      rounded-[--section-header-slots-count-border-radius]
      gap-[--section-header-slots-count-item-spacing]
      px-[--section-header-slots-count-px]
      py-[--section-header-slots-count-py]
    `,
    leadingIconWrapper: `
      leading-[0px]
      text-[--section-header-variants-checked-true-leading-icon-color-disabled]
    `,
    icon: `
      relative
      z-[3]
    `,
    connectorBottom: `
      after:absolute
      after:top-[--section-header-slots-connector-bottom-top]
      after:left-[--section-header-slots-connector-bottom-left]
      after:bg-[--section-header-slots-connector-bottom-bg-color]
      after:h-[--section-header-slots-connector-bottom-height]
      after:w-[--section-header-slots-connector-bottom-width]
      z-[1]
    `,
    connectorTop: `
      before:absolute
      before:top-[--section-header-slots-connector-top-top]
      before:left-[--section-header-slots-connector-top-left]
      before:bg-[--section-header-slots-connector-top-bg-color]
      before:h-[--section-header-slots-connector-top-height]
      before:w-[--section-header-slots-connector-top-width]
      z-[2]
    `,
  },
  variants: {
    disabled: {
      false: {
        base: `
          cursor-pointer
          hover:bg-[--section-header-slots-base-bg-color-hover]
          active:bg-[--section-header-slots-base-bg-color-active]
          focus:bg-[--section-header-slots-base-bg-color-focus]
        `,
        count: `
          text-[--section-header-slots-count-color-default]
        `,
      },
      true: {
        base: `
          bg-[--section-header-slots-base-bg-color-disabled]
        `,
        label: `
          text-[--section-header-slots-label-color-disabled]
        `,
        count: `
          text-[--section-header-slots-count-color-disabled]
        `,
      },
    },
    completed: {
      false: {
        leadingIconWrapper: `
          text-[--section-header-slots-leading-icon-color-default]
        `,
      },
      true: {
        leadingIconWrapper: `
          text-[--section-header-variants-checked-true-leading-icon-color-default]
        `,
      },
    },
    selected: {
      true: {
        base: `
          bg-[--section-header-slots-base-bg-color-selected]
          hover:bg-[--section-header-slots-base-bg-color-selected]
          active:bg-[--section-header-slots-base-bg-color-selected]
          focus:bg-[--section-header-slots-base-bg-color-selected]
        `,
      },
    },
  },
  defaultVariants: {
    selected: false,
    completed: false,
    disabled: false,
  },
});

export type SectionHeaderTvProps = VariantProps<typeof sectionHeaderTvProps>;

export type SectionHeaderOwnProps = Partial<{
  label: string;
  topConnector: boolean;
  bottomConnector: boolean;
  count: number;
  total: number;
}>;

export type SectionHeaderProps = SectionHeaderTvProps &
  SectionHeaderOwnProps &
  Class;

export {SectionHeader};
