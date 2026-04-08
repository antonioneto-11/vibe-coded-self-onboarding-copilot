import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {
  floatingFormActionsSlotsBaseResizingW,
  floatingFormActionsSlotsBaseResizingH,
  floatingFormActionsSlotsContainerResizingW,
  floatingFormActionsSlotsContainerResizingH,
  floatingFormActionsSlotsContainerLayout,
} from 'Catalyst/tokens/output/floating-form-actions';
import {default as FloatingFormActions} from './FloatingFormActions.svelte';
import type {ButtonProps} from '../Button';

export const floatingFormActionsTvProps = tv({
  slots: {
    base: `
      flex
      justify-center
      sticky
      bottom-0
      left-0
      right-0
      resize ${floatingFormActionsSlotsBaseResizingW}
      resize ${floatingFormActionsSlotsBaseResizingH}
      py-[--floating-form-actions-slots-base-py]
      pointer-events-none
    `,
    container: `
      w-fit
      ${floatingFormActionsSlotsContainerResizingW}
      ${floatingFormActionsSlotsContainerResizingH}
      ${floatingFormActionsSlotsContainerLayout}
      shadow-[--floating-form-actions-slots-container-box-shadow]
      gap-[--floating-form-actions-slots-container-item-spacing]
      bg-[--floating-form-actions-slots-container-bg-color]
      px-[--floating-form-actions-slots-container-px]
      py-[--floating-form-actions-slots-container-py]
      rounded-[--floating-form-actions-slots-container-border-radius]
      pointer-events-auto
    `,
    primaryAction: `
      sm:min-w-[--floating-form-actions-slots-primary-action-min-width]
    `,
    secondaryAction: `
      sm:min-w-[--floating-form-actions-slots-secondary-action-min-width]
    `,
  },
});

export type FloatingFormActionsTvProps = VariantProps<
  typeof floatingFormActionsTvProps
>;

export type FloatingFormActionsOwnProps = Partial<{
  secondaryAction: boolean;
  primaryLabel: ButtonProps['label'];
  secondaryLabel: ButtonProps['label'];
  primaryType: ButtonProps['type'];
  formId: ButtonProps['form'];
}>;

export type FloatingFormActionsProps = FloatingFormActionsTvProps &
  FloatingFormActionsOwnProps &
  Class;

export {FloatingFormActions};
