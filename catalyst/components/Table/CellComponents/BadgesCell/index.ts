import {type ButtonGroup} from 'flowbite-svelte';
import {type VariantProps, tv} from 'tailwind-variants';
import {type ComponentProps} from 'svelte';
import {type Class} from 'Catalyst/class';
import {default as BadgesCell} from './BadgesCell.svelte';

export const badgesCellTvProps = tv({
  slots: {
    base: `
      flex
      flex-wrap
      gap-[--table-body-cell-profile-slots-base-item-spacing]
      px-[--table-body-cell-profile-slots-base-px]
      py-[--table-body-cell-profile-slots-base-py]
    `,
  },
});

export type BadgesCellTvProps = VariantProps<typeof badgesCellTvProps>;

export type BadgesCellOwnProps = {
  badges: string[];
};

export type ProfileCellProps = ComponentProps<ButtonGroup> &
  BadgesCellTvProps &
  BadgesCellOwnProps &
  Class;

export {BadgesCell};
