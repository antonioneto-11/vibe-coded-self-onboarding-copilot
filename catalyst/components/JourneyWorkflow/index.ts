import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {JourneyStep} from 'Types/deals/settings/PlatformEmails/JourneySettingsType';

export const journeyWorkflowTvProps = tv({
  slots: {
    base: `
      flex
      flex-col
    `,
  },
  variants: {
    alignment: {
      center: {
        base: `
          items-center
        `,
      },
      start: {
        base: `
          items-start
        `,
      },
      end: {
        base: `
          items-end
        `,
      },
    },
  },
  defaultVariants: {
    alignment: 'center',
  },
});

export type JourneyWorkflowTvProps = VariantProps<
  typeof journeyWorkflowTvProps
>;

export type JourneyWorkflowOwnProps = {
  workflowData: JourneyStep[];
  showInfiniteLoop?: boolean;
  onEditNode: (node: JourneyStep) => void;
  onPreviewNode?: (node: JourneyStep) => void;
  isEditable?: boolean;
  alignment?: JourneyWorkflowTvProps['alignment'];
};

export type JourneyWorkflowProps = JourneyWorkflowTvProps &
  JourneyWorkflowOwnProps;

export {default as JourneyWorkflow} from './JourneyWorkflow.svelte';
export {UShapeConnector} from './UShapeConnector';
