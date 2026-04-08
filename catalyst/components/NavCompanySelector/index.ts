import type {DropdownItem as NavCompanySelectorPrimitive} from 'flowbite-svelte';
import type {ComponentProps} from 'svelte';
import type {VariantProps} from 'tailwind-variants';
import {tv} from 'tailwind-variants';
import type {Class} from 'Catalyst/class';
import type {AvatarProps} from 'Catalyst/components/Avatar';
import {
  navCompanySelectorSlotsBaseResizingW,
  navCompanySelectorSlotsHeaderResizingH,
  navCompanySelectorSlotsHeaderResizingW,
  navCompanySelectorSlotsHeaderTextOverflow,
  navCompanySelectorSlotsLabelResizingH,
  navCompanySelectorSlotsLabelResizingW,
  navCompanySelectorSlotsLabelTextOverflow,
  navCompanySelectorSlotsTrailingIconWrapperLayout,
  navCompanySelectorSlotsTrailingIconWrapperResizingH,
  navCompanySelectorSlotsTrailingIconWrapperResizingW,
} from 'Catalyst/tokens/output/navigation/nav-company-selector';
import {default as NavCompanySelector} from './NavCompanySelector.svelte';

export const navCompanySelectorTvProps = tv({
  slots: {
    base: `
      flex items-center text-left
      space-x-[--menu-item-avatar-image-slots-base-item-spacing]
      rounded-[--nav-company-selector-slots-base-border-radius]
      bg-[--menu-item-avatar-image-slots-base-default]
      px-[--menu-item-avatar-image-slots-base-px]
      py-[--menu-item-avatar-image-slots-base-py]
      hover:bg-[--menu-item-avatar-image-slots-base-hover]
      focus-visible:bg-[--menu-item-avatar-image-slots-base-focus]
      active:bg-[--menu-item-avatar-image-slots-base-active]
    `,
    content: `
      ${navCompanySelectorSlotsHeaderTextOverflow}
      w-full
    `,
    header: `
      ${navCompanySelectorSlotsHeaderResizingH}
      ${navCompanySelectorSlotsHeaderResizingW}
      ${navCompanySelectorSlotsHeaderTextOverflow}
      w-[--nav-company-selector-slots-content-header-width]
      text-[--nav-company-selector-slots-header-color]
      [font:--nav-company-selector-slots-header-typography]
      *:font-[--nav-company-selector-slots-header-font-weight]
    `,
    iconWrapper: `
      ${navCompanySelectorSlotsTrailingIconWrapperLayout}
      ${navCompanySelectorSlotsTrailingIconWrapperResizingH}
      ${navCompanySelectorSlotsTrailingIconWrapperResizingW}
      px-[--nav-company-selector-slots-trailing-icon-wrapper-px]
      py-[--nav-company-selector-slots-trailing-icon-wrapper-py]
      leading-[0]
      text-[--nav-company-selector-slots-trailing-icon-color]
    `,
    label: `
      ${navCompanySelectorSlotsLabelResizingH}
      ${navCompanySelectorSlotsLabelResizingW}
      ${navCompanySelectorSlotsLabelTextOverflow}
      w-[--nav-company-selector-slots-content-label-width]
      text-[--nav-company-selector-slots-label-color]
      [font:--nav-company-selector-slots-label-typography]
      *:font-[--nav-company-selector-slots-label-font-weight]
    `,
  },
  variants: {
    collapse: {
      false: {
        base: `
          ${navCompanySelectorSlotsBaseResizingW}
        `,
      },
      true: {},
    },
  },
});

export type NavCompanySelectorPrimitiveProps =
  ComponentProps<NavCompanySelectorPrimitive>;

export type NavCompanySelectorTVProps = VariantProps<
  typeof navCompanySelectorTvProps
>;

export type UserDashboardContext = Partial<{
  id: string;
  name: string;
  logo: string;
  type: string;
  flags: {[key: string]: boolean};
}>;

export type NavCompanySelectorOwnProps = Partial<{
  avatar: AvatarProps['src'];
  header: string;
  label: string;
  selectedContext: UserDashboardContext;
  type: 'button' | 'dropdown';
}>;

export type NavCompanySelectorProps = Pick<
  NavCompanySelectorPrimitiveProps,
  'href'
> &
  NavCompanySelectorTVProps &
  NavCompanySelectorOwnProps &
  Class;

export {NavCompanySelector};
