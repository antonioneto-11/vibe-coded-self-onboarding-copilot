import {type VariantProps, tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {
  navSecondaryLevelSlotsBaseLayout,
  navSecondaryLevelSlotsBaseResizingH,
  navSecondaryLevelSlotsBaseResizingW,
  navSecondaryLevelSlotsFooterResizingH,
  navSecondaryLevelSlotsFooterResizingW,
  navSecondaryLevelSlotsHeaderResizingH,
  navSecondaryLevelSlotsHeaderResizingW,
  navSecondaryLevelVariantsCollapseTrueHeaderPosition,
} from 'Catalyst/tokens/output/navigation/nav-secondary-level';
import {default as NavSecondaryLevel} from './NavSecondaryLevel.svelte';

export const navSecondaryLevelTvProps = tv({
  slots: {
    base: `
      ${navSecondaryLevelSlotsBaseLayout}
      ${navSecondaryLevelSlotsBaseResizingW}
      ${navSecondaryLevelSlotsBaseResizingH}
      inline-flex
    `,
    footer: `
      ${navSecondaryLevelSlotsFooterResizingH}
      ${navSecondaryLevelSlotsFooterResizingW}
      pt-[--nav-secondary-level-slots-footer-pt]
      px-[--nav-secondary-level-slots-footer-px]
      pb-[--nav-secondary-level-slots-footer-pb]
    `,
    header: `
      ${navSecondaryLevelSlotsHeaderResizingW}
      ${navSecondaryLevelSlotsHeaderResizingH}
      px-[--nav-secondary-level-slots-header-px]
      py-[--nav-secondary-level-slots-header-py]
      h-[5.25rem] *:absolute
    `,
  },
  variants: {
    collapse: {
      false: {},
      true: {
        footer: `
          [--nav-secondary-level-variants-collapse-true-footer-display]
        `,
        header: `
          ${navSecondaryLevelVariantsCollapseTrueHeaderPosition}
          [--nav-secondary-level-variants-collapse-true-header-position]
        `,
      },
    },
  },
  defaultVariants: {
    collapse: false,
  },
});

export type NavSecondaryLevelTvProps = VariantProps<
  typeof navSecondaryLevelTvProps
>;

export type NavSecondaryLevelOwnProps = Partial<{}>;

export type NavSecondaryLevelProps = NavSecondaryLevelTvProps &
  NavSecondaryLevelOwnProps &
  Class;

export {NavSecondaryLevel};
