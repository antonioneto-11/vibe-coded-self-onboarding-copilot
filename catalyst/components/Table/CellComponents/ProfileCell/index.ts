import {type ButtonGroup} from 'flowbite-svelte';
import {type VariantProps, tv} from 'tailwind-variants';
import {type ComponentProps} from 'svelte';
import {type Class} from 'Catalyst/class';
import {default as ProfileCell} from './ProfileCell.svelte';
import {
  tableBodyCellProfileVariantsInvestorTypeIndividualBadgeSemantic,
  tableBodyCellProfileVariantsInvestorTypeCorporationBadgeSemantic,
  tableBodyCellProfileVariantsInvestorTypeTrustBadgeSemantic,
  tableBodyCellProfileVariantsInvestorTypeJointBadgeSemantic,
  tableBodyCellProfileVariantsInvestorTypeManagedBadgeSemantic,
} from 'Catalyst/tokens/output/table/table-body-cell-profile';

export const badgeSemantic = {
  individual: tableBodyCellProfileVariantsInvestorTypeIndividualBadgeSemantic,
  corporation: tableBodyCellProfileVariantsInvestorTypeCorporationBadgeSemantic,
  trust: tableBodyCellProfileVariantsInvestorTypeTrustBadgeSemantic,
  joint: tableBodyCellProfileVariantsInvestorTypeJointBadgeSemantic,
  managed: tableBodyCellProfileVariantsInvestorTypeManagedBadgeSemantic,
};

export const profileCellTvProps = tv({
  slots: {
    base: `
      flex flex-col justify-center
      gap-[--table-body-cell-profile-slots-base-item-spacing]
      py-[--table-body-cell-profile-slots-base-py]
    `,
    nameBadgeWrapper: `
      h-[24px]
      flex flex-row items-center
      gap-[--table-body-cell-profile-slots-name-badge-wrapper-item-spacing]
    `,
    name: `
      text-[--table-body-cell-profile-slots-name-color]
      [font:--table-body-cell-profile-slots-title-typography]
      ![font-weight:--table-body-cell-profile-slots-title-font-weight]
    `,
    email: `
      text-[--table-body-cell-profile-slots-email-color]
      [font:--table-body-cell-profile-slots-email-typography]
      ![font-weight:--table-body-cell-profile-slots-email-font-weight]
    `,
    phone: `
      text-[--table-body-cell-profile-slots-phone-number-color]
      [font:--table-body-cell-profile-slots-phone-number-typography]
      ![font-weight:--table-body-cell-profile-slots-phone-number-font-weight]
    `,
  },
});

export type ProfileCellTvProps = VariantProps<typeof profileCellTvProps>;

export type ProfileCellOwnProps = {
  name: string;
  badgeLabel: string;
  email: string;
  phone: string;
};

export type ProfileCellProps = ComponentProps<ButtonGroup> &
  ProfileCellTvProps &
  ProfileCellOwnProps &
  Class;

export {ProfileCell};
