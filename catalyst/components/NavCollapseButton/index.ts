import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {
  navCollapseButtonSlotsBaseResizingH,
  navCollapseButtonSlotsBaseResizingW,
} from 'Catalyst/tokens/output/navigation/nav-collapse-button';
import {default as NavCollapseButton} from './NavCollapseButton.svelte';

export const navCollapseButtonTvProps = tv({
  slots: {
    base: `
      ${navCollapseButtonSlotsBaseResizingH}
      ${navCollapseButtonSlotsBaseResizingW}
      rounded-[--nav-collapse-button-slots-base-border-radius]
      bg-[--nav-collapse-button-slots-base-surface-default]
      px-[--nav-collapse-button-slots-base-px]
      py-[--nav-collapse-button-slots-base-py]
      leading-[0]
      text-[--nav-collapse-button-slots-base-on-surface-default]
      hover:bg-[--nav-collapse-button-slots-base-surface-hover]

      outline
      outline-[--nav-collapse-button-slots-base-border-color]
      outline-offset-[-1px]
      outline-1

      focus:outline-[--nav-collapse-button-slots-base-border-color]
      focus:outline-offset-0
      focus:outline-1

      focus:ring-0
      focus-visible:bg-[--nav-collapse-button-slots-base-surface-hover]
      focus-visible:outline-none
      focus-visible:ring-[length:--button-base-focus-ring-width]
      focus-visible:ring-[--nav-collapse-button-slots-base-border-color]
      active:bg-[--nav-collapse-button-slots-base-surface-active]
      z-10
    `,
    icon: '',
  },
});

export type NavCollapseButtonTVProps = VariantProps<
  typeof navCollapseButtonTvProps
>;

export type NavCollapseButtonOwnProps = Partial<{
  collapse: boolean;
}>;

export type NavCollapseButtonProps = NavCollapseButtonTVProps &
  NavCollapseButtonOwnProps &
  Class;

export {NavCollapseButton};
