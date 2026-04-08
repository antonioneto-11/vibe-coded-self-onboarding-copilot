import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {
  launchChecklistSlotsBaseLayout,
  launchChecklistSlotsBaseResizingH,
  launchChecklistSlotsBaseResizingW,
} from 'Catalyst/tokens/output/launch-checklist/launch-checklist';
import {default as LaunchChecklist} from './LaunchChecklist.svelte';

export const launchChecklistTvProps = tv({
  slots: {
    base: `
      ${launchChecklistSlotsBaseLayout}
      ${launchChecklistSlotsBaseResizingH}
      ${launchChecklistSlotsBaseResizingW}
      gap-[--launch-checklist-slots-base-item-spacing]
      py-[--launch-checklist-slots-base-py]
      px-[--launch-checklist-slots-base-px]
    `,
  },
});

export type LaunchChecklistTvProps = VariantProps<
  typeof launchChecklistTvProps
>;

export type LaunchChecklistOwnProps = Partial<{}>;

export type LaunchChecklistProps = LaunchChecklistTvProps &
  LaunchChecklistOwnProps &
  Class;

export {LaunchChecklist};
