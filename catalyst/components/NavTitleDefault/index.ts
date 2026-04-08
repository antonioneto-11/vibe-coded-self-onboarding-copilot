import {type ComponentProps} from 'svelte';
import {tv} from 'tailwind-variants';
import {type Class} from 'Catalyst/class';
import {type IconProps} from 'Catalyst/components/Icon';
import {
  navTitleDefaultSlotsBaseLayout,
  navTitleDefaultSlotsBaseResizingH,
  navTitleDefaultSlotsBaseResizingW,
} from 'Catalyst/tokens/output/navigation/nav-title-default';
import {default as NavTitleDefault} from './NavTitleDefault.svelte';

// eslint-disable-next-line @typescript-eslint/consistent-type-imports
import {Badge} from 'Catalyst/components/Badge';

export const navTitleDefaultTvProps = tv({
  slots: {
    badge: '',
    base: `
      ${navTitleDefaultSlotsBaseLayout}
      ${navTitleDefaultSlotsBaseResizingH}
      ${navTitleDefaultSlotsBaseResizingW}
      px-[--nav-title-default-slots-base-px]
      py-[--nav-title-default-slots-base-py]
      space-x-[--nav-title-default-slots-base-item-spacing]
      inline-flex items-center w-max
    `,
    icon: `
      *:text-[--nav-title-default-slots-icon-color]
    `,
    label: `
      text-[--nav-title-default-slots-label-color]
      [font:--nav-title-default-slots-label-typography]
      *:font-[--nav-title-default-slots-label-font-weight]
    `,
  },
});

export type NavTitleDefaultOwnProps = Partial<{
  badge: string;
  badgeSemantic: ComponentProps<Badge>['semantic'];
  icon: IconProps['name'];
  label: string;
  showDotIcon: boolean;
  showDefaultSlotsIcon: boolean;
}>;

export type NavTitleDefaultProps = NavTitleDefaultOwnProps & Class;

export {NavTitleDefault};
