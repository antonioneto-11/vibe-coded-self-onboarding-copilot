import {type LaunchChecklistSection} from 'Store/launchChecklistStore';
import {type VariantProps, tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {type NavTitleDealProps} from 'Catalyst/components/NavTitleDeal';
import {type NavTitleDefaultProps} from 'Catalyst/components/NavTitleDefault';
import {type SidebarGroupProps} from 'Catalyst/components/SidebarGroup';
import {type SidebarItemProps} from 'Catalyst/components/SidebarItem';
import {type UserDashboardContext} from 'Catalyst/components/NavCompanySelector';
import {default as Navigation} from './Navigation.svelte';

export const navigationTvProps = tv({});

export type NavigationTVProps = VariantProps<typeof navigationTvProps>;

type SecondaryNavFooter = {
  href: SidebarItemProps['href'];
  label: SidebarItemProps['label'];
};

export type SecondaryNavOption = {
  href: SidebarItemProps['href'];
  label: SidebarItemProps['label'];
  trailingIcon?: SidebarItemProps['trailingIcon'];
  hidden?: boolean;
};

type SecondaryNavGroup = {
  label?: SidebarGroupProps['label'];
  options: SecondaryNavOption[];
};

type BasePrimaryNavOptionWithSecondaryNav = {
  footer?: SecondaryNavFooter;
  header:
    | ({type: 'assetTitle'} & NavTitleDealProps)
    | ({type: 'default'} & NavTitleDefaultProps);
  icon: SidebarItemProps['icon'];
  label: SidebarItemProps['label'];
  hidden?: SidebarItemProps['hidden'];
};

type PrimaryNavOptionWithSecondaryNav = BasePrimaryNavOptionWithSecondaryNav &
  (
    | {groups: SecondaryNavGroup[]}
    | {launchChecklistProgress?: LaunchChecklistSection[]}
  );

type PrimaryNavOptionWithoutSecondaryNav = {
  href: SidebarItemProps['href'];
  icon: SidebarItemProps['icon'];
  label: SidebarItemProps['label'];
  hidden?: SidebarItemProps['hidden'];
};

export type PrimaryNavOption =
  | PrimaryNavOptionWithSecondaryNav
  | PrimaryNavOptionWithoutSecondaryNav;

type PrimaryNavGroup = {
  label?: SidebarGroupProps['label'];
  options: PrimaryNavOption[];
};

export type NavigationOwnProps = Partial<{
  groups: PrimaryNavGroup[];
  selectedContext: UserDashboardContext;
  hasContexts: boolean;
  isSvelteKitContext: boolean;
  pathname: string;
}>;

export type NavigationProps = NavigationTVProps & NavigationOwnProps & Class;

export {Navigation};
