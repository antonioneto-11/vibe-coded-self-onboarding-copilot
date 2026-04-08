import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {
  sectionSlotsBaseLayout,
  sectionSlotsBaseResizingH,
  sectionSlotsBaseResizingW,
  sectionSlotsStepWrapperResizingH,
  sectionSlotsStepWrapperResizingW,
} from 'Catalyst/tokens/output/launch-checklist/section';
import {default as Section} from './Section.svelte';
import type {LaunchChecklistStep} from 'Store/launchChecklistStore';

export const sectionTvProps = tv({
  slots: {
    base: `
      ${sectionSlotsBaseLayout}
      ${sectionSlotsBaseResizingH}
      ${sectionSlotsBaseResizingW}
      outline
      outline-offset-[calc(var(--section-slots-base-outline-width)*-1)]
      outline-[calc(var(--section-slots-base-outline-width))]
      outline-[--section-slots-base-border-color]
      rounded-[--section-slots-base-border-radius]
      gap-[--section-slots-base-item-spacing]
      py-[--section-slots-base-py]
      px-[--section-slots-base-px]
    `,
    stepWrapper: `
      ${sectionSlotsStepWrapperResizingH}
      ${sectionSlotsStepWrapperResizingW}
      gap-[sectionSlotsStepWrapperItemSpacing]
      pt-[--section-slots-step-wrapper-pt]
      pb-[--section-slots-step-wrapper-pb]
      px-[--section-slots-step-wrapper-px]
    `,
  },
  variants: {
    active: {
      true: {
        base: `
          outline-[--section-variants-has-sub-steps-true]
        `,
      },
    },
  },
});

export type SectionTvProps = VariantProps<typeof sectionTvProps>;

export type SectionOwnProps = Partial<{
  index: number;
  name: string;
  label: string;
  steps: LaunchChecklistStep[];
  completed: boolean;
  disabled: boolean;
  target?: string;
}>;

export type SectionProps = SectionTvProps & SectionOwnProps & Class;

export {Section};
