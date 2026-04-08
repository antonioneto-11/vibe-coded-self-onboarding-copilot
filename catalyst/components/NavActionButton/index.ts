import type {HTMLButtonAttributes} from 'svelte/elements';
import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import {
  navActionButtonSlotsBaseResizingH,
  navActionButtonSlotsBaseResizingW,
} from 'Catalyst/tokens/output/navigation/nav-action-button';
import {default as NavActionButton} from './NavActionButton.svelte';

export const navActionButtonTvProps = tv({
  slots: {
    base: `
      ${navActionButtonSlotsBaseResizingH}
      ${navActionButtonSlotsBaseResizingW}
    `,
  },
});

export type NavActionButtonTVProps = VariantProps<
  typeof navActionButtonTvProps
>;

export type NavActionButtonOwnProps = Partial<{
  collapse: boolean;
  label: string;
}>;

export type NavActionButtonProps = HTMLButtonAttributes &
  NavActionButtonTVProps &
  NavActionButtonOwnProps &
  Class;

export {NavActionButton};
