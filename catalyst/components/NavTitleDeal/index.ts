import {type ComponentProps} from 'svelte';
import {type VariantProps, tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {
  navTitleDealSlotsBaseLayout,
  navTitleDealSlotsBaseResizingH,
  navTitleDealSlotsBaseResizingW,
  navTitleDealSlotsCompanyNameWrapperResizingH,
  navTitleDealSlotsCompanyNameWrapperResizingW,
  navTitleDealSlotsTrailingIconDensity,
  navTitleDealSlotsTrailingIconGlyph,
  navTitleDealSlotsTrailingIconSize,
} from 'Catalyst/tokens/output/navigation/nav-title-deal';
import {default as NavTitleDeal} from './NavTitleDeal.svelte';

// eslint-disable-next-line @typescript-eslint/consistent-type-imports
import {Badge} from 'Catalyst/components/Badge';

export const navTitleDealTvProps = tv({
  slots: {
    badge: '',
    base: `
      ${navTitleDealSlotsBaseLayout}
      ${navTitleDealSlotsBaseResizingH}
      ${navTitleDealSlotsBaseResizingW}
      inline-flex items-center
      py-[--nav-title-deal-slots-base-py]
      px-[--nav-title-deal-slots-base-px]
      space-x-[--nav-title-deal-slots-base-item-spacing]
      rounded-[--nav-title-deal-slots-base-border-radius]
    `,
    companyName: `
      text-[--nav-title-deal-slots-company-name-color]
      [font:--nav-title-deal-slots-company-name-typography]
      *:font-[--nav-title-deal-slots-company-name-font-weight]
    `,
    companyNameWrapper: `
      ${navTitleDealSlotsCompanyNameWrapperResizingH}
      ${navTitleDealSlotsCompanyNameWrapperResizingW}
      space-x-[--nav-title-deal-slots-company-name-wrapper-item-spacing]
    `,
    dealName: `
      text-[--nav-title-deal-slots-deal-name-color]
      [font:--nav-title-deal-slots-deal-name-typography]
      *:font-[--nav-title-deal-slots-deal-name-font-weight]
    `,
    trailingIcon: `
      ${navTitleDealSlotsTrailingIconGlyph}
      ${navTitleDealSlotsTrailingIconSize}
      ${navTitleDealSlotsTrailingIconDensity}
      *:text-[--nav-title-deal-slots-trailing-icon-color]
    `,
  },
});

export type NavTitleDealOwnProps = Partial<{
  badge: string;
  badgeSemantic: ComponentProps<Badge>['semantic'];
  companyName: string;
  dealName: string;
  isTrigger: boolean;
  canEditDeal: boolean;
  canEndDeal: boolean;
  onClick: () => void;
}>;

export type NavTitleDealTvProps = VariantProps<typeof navTitleDealTvProps>;

export type NavTitleDealProps = NavTitleDealTvProps &
  NavTitleDealOwnProps &
  Class;

export {NavTitleDeal};
