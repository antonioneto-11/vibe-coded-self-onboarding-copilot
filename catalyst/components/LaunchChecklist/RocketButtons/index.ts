import {type VariantProps, tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {
  rocketButtonSlotsBaseLayout,
  rocketButtonSlotsBaseResizingW,
  rocketButtonSlotsBaseResizingH,
  rocketButtonSlotsLabelResizingW,
  rocketButtonSlotsContainerResizingW,
  rocketButtonSlotsContainerResizingH,
} from 'Catalyst/tokens/output/launch-checklist/rocket-button';
import {default as RocketButton} from './RocketButton.svelte';

export const rocketButtonTvProps = tv({
  slots: {
    base: `
      ${rocketButtonSlotsBaseLayout}
      ${rocketButtonSlotsBaseResizingW}
      ${rocketButtonSlotsBaseResizingH}
      relative
      items-center
      px-[--rocket-button-slots-base-px]
      py-[--rocket-button-slots-base-py]
    `,
    container: `
      ${rocketButtonSlotsBaseLayout}
      ${rocketButtonSlotsContainerResizingW}
      ${rocketButtonSlotsContainerResizingH}
      relative
      items-center
      bg-[--rocket-button-slots-base-bg-color-default]
      rounded-[--rocket-button-slots-container-border-radius]
      overflow-[--rocket-button-slots-container-text-overlay]
      px-[--rocket-button-slots-container-px]
      gap-[--rocket-button-slots-container-item-spacing]
      py-[--rocket-button-slots-container-py]
      w-[--rocket-button-slots-container-width]
    `,
    label: `
      ${rocketButtonSlotsLabelResizingW}
      text-[--rocket-button-slots-label-color-default]
      [font:--rocket-button-slots-label-typography]
      font-[--rocket-button-slots-label-font-weight]
      overflow-[--rocket-button-slots-label-text-overlay]
    `,
    leadingIconWrapper: `
      leading-[0px]
      text-[--rocket-button-slots-leading-icon-color-default]
    `,
    connectorTop: `
      before:absolute
      before:top-[--rocket-button-slots-connector-top-top]
      before:left-[--rocket-button-slots-connector-top-left]
      before:bg-[--rocket-button-slots-connector-top-bg-color]
      before:h-[--rocket-button-slots-connector-top-height]
      before:w-[--rocket-button-slots-connector-top-width]
    `,
  },
  variants: {
    disabled: {
      false: {
        container: `
          cursor-pointer
          hover:bg-[--rocket-button-slots-base-bg-color-hover]
          active:bg-[--rocket-button-slots-base-bg-color-active]
          focus:bg-[--rocket-button-slots-base-bg-color-focus]
        `,
      },
      true: {
        container: `
          text-[--rocket-button-slots-leading-icon-color-disabled]
          bg-[--rocket-button-slots-base-bg-color-disabled]
        `,
        label: `
          text-[--rocket-button-slots-label-color-disabled]
        `,
      },
    },
    active: {
      true: {
        container: `
          bg-[--rocket-button-slots-base-bg-color-active]
          hover:bg-[--rocket-button-slots-base-bg-color-active]
          active:bg-[--rocket-button-slots-base-bg-color-active]
          focus:bg-[--rocket-button-slots-base-bg-color-active]
        `,
      },
    },
  },
  defaultVariants: {
    active: false,
    disabled: false,
    topConnector: true,
  },
});

export type RocketButtonTvProps = VariantProps<typeof rocketButtonTvProps>;

export type RocketButtonOwnProps = Partial<{
  label: string;
  topConnector: boolean;
}>;

export type RocketButtonProps = RocketButtonTvProps &
  RocketButtonOwnProps &
  Class;

export {RocketButton};
