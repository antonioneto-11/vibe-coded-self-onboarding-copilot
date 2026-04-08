import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {
  navPrimaryLevelSlotsBaseLayout,
  navPrimaryLevelSlotsBaseResizingW,
  navPrimaryLevelSlotsBaseResizingH,
  navPrimaryLevelSlotsFooterResizingW,
  navPrimaryLevelSlotsFooterResizingH,
  navPrimaryLevelSlotsFooterLayout,
} from 'Catalyst/tokens/output/navigation/nav-primary-level';
import {default as NavPrimaryLevel} from './NavPrimaryLevel.svelte';

export const navPrimaryLevelTvProps = tv({
  slots: {
    base: `
      ${navPrimaryLevelSlotsBaseLayout}
      ${navPrimaryLevelSlotsBaseResizingW}
      ${navPrimaryLevelSlotsBaseResizingH}
      inline-flex flex-col
    `,
    footer: `
      ${navPrimaryLevelSlotsFooterResizingH}
      ${navPrimaryLevelSlotsFooterResizingW}
      ${navPrimaryLevelSlotsFooterLayout}
      mt-auto
      px-[--nav-primary-level-slots-footer-px]
      py-[--nav-primary-level-slots-footer-py]
      space-y-[--nav-primary-level-slots-footer-item-spacing]
    `,
    header: `
    pt-[--nav-primary-level-slots-header-pt]
    px-[--nav-primary-level-slots-header-px]
    pb-[--nav-primary-level-slots-header-pb]
    space-y-[--nav-primary-level-slots-header-item-spacing]
  `,
  },
});

export type NavPrimaryLevelTvProps = VariantProps<
  typeof navPrimaryLevelTvProps
>;

export type NavPrimaryLevelOwnProps = Partial<{
  collapse: boolean;
}>;

export type NavPrimaryLevelProps = NavPrimaryLevelTvProps &
  NavPrimaryLevelOwnProps &
  Class;

export {NavPrimaryLevel};
