import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {
  sectionStepSlotsBaseLayout,
  sectionStepSlotsBaseResizingH,
  sectionStepSlotsBaseResizingW,
  sectionStepSlotsLabelResizingW,
} from 'Catalyst/tokens/output/launch-checklist/section-step';
import {default as SectionStep} from './SectionStep.svelte';

export const sectionStepTvProps = tv({
  slots: {
    base: `
      ${sectionStepSlotsBaseLayout}
      ${sectionStepSlotsBaseResizingH}
      ${sectionStepSlotsBaseResizingW}
      items-center
      bg-[--section-step-slots-base-bg-color-default]
      rounded-[--section-step-slots-base-border-radius]
      overflow-[--section-step-slots-base-text-overflow]
      gap-[--section-step-slots-base-item-spacing]
      py-[--section-step-slots-base-py]
      px-[--section-step-slots-base-px]
    `,
    label: `
      ${sectionStepSlotsLabelResizingW}
      text-[--section-step-slots-label-color-default]
      [font:--section-step-slots-label-typography]
      font-[--section-steps-slots-label-font-weight]
      overflow-[--section-step-slots-label-text-overflow]
    `,
    leadingIconWrapper: `
      leading-[0px]
      text-[--section-step-slots-leading-icon-color-default]
    `,
  },
  variants: {
    disabled: {
      false: {
        base: `
          cursor-pointer
          hover:bg-[--section-step-slots-base-bg-color-hover]
          active:bg-[--section-step-slots-base-bg-color-active]
          focus:bg-[--section-step-slots-base-bg-color-focus]
        `,
      },
      true: {
        base: `
          pointer-events-none
          bg-[--section-step-slots-base-bg-color-disabled]
        `,
        label: `
          text-[--section-step-slots-label-color-disabled]
        `,
      },
    },
    completed: {
      false: {
        leadingIconWrapper: `
          text-[--section-step-slots-leading-icon-color-default]
        `,
      },
      true: {
        label: `
          text-[--section-step-variants-checked-true-label-color-default]
        `,
        leadingIconWrapper: `
          text-[--section-step-variants-checked-true-leading-icon-color-default]
        `,
      },
    },
    selected: {
      true: {
        base: `
          bg-[--section-step-slots-base-bg-color-selected]
          hover:bg-[--section-step-slots-base-bg-color-selected]
          active:bg-[--section-step-slots-base-bg-color-selected]
          focus:bg-[--section-step-slots-base-bg-color-selected]
        `,
        leadingIconWrapper: `
          text-[--section-step-slots-leading-icon-color-selected]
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

export type SectionStepTvProps = VariantProps<typeof sectionStepTvProps>;

export type SectionStepOwnProps = Partial<{
  label: string;
  target: string;
}>;

export type SectionStepProps = SectionStepTvProps & SectionStepOwnProps & Class;

export {SectionStep};
