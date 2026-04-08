import {EntityTypes} from 'Store/investorProfile/profilesStore';
import {type BaseProfile} from 'Store/investorProfile/profilesStore';

export enum InvestorProfileLabels {
  INDIVIDUAL = 'Myself/As an individual',
  JOINT = 'Joint (more than one individual)',
  TRUST = 'Trust',
  CORPORATION = 'Corporation',
  MANAGED = 'IRA/Managed',
}

export const NEW_PROFILE_TITLES = {
  [EntityTypes.INDIVIDUAL]: 'Individual Profile',
  [EntityTypes.JOINT]: 'Joint',
  [EntityTypes.TRUST]: 'Trust',
  [EntityTypes.CORPORATION]: 'Corporation',
  [EntityTypes.MANAGED]: 'Managed / IRA',
};

export const SHORT_PROFILE_TITLES = {
  [EntityTypes.INDIVIDUAL]: 'Individual',
  [EntityTypes.JOINT]: 'Joint',
  [EntityTypes.TRUST]: 'Trust',
  [EntityTypes.CORPORATION]: 'Corporation',
  [EntityTypes.MANAGED]: 'Managed / IRA',
};

export const INVESTOR_PROFILE_ITEMS = [
  {
    label: InvestorProfileLabels.INDIVIDUAL,
    value: EntityTypes.INDIVIDUAL,
  },
  {
    label: InvestorProfileLabels.JOINT,
    value: EntityTypes.JOINT,
  },
  {
    label: InvestorProfileLabels.TRUST,
    value: EntityTypes.TRUST,
  },
  {
    label: InvestorProfileLabels.CORPORATION,
    value: EntityTypes.CORPORATION,
  },
  {
    label: InvestorProfileLabels.MANAGED,
    value: EntityTypes.MANAGED,
  },
];

export const TIN_CONDENSED_TOOLTIP =
  'We are required by law to collect this information. All information is privately sent and stored using highly secure methods (AES-256 encryption) and will be used for documentation completion and identity verification.';

export const getName = (entity: BaseProfile): string => {
  if (!entity) return '';

  if (entity.first_name || entity.last_name)
    return `${entity.first_name ?? ''} ${entity.last_name ?? ''}`;

  return entity.name;
};

export const getNameLabel = (
  primaryEntityName: string,
  secondaryEntityName: string
): string => {
  if (!secondaryEntityName) return primaryEntityName;

  return `${primaryEntityName} & ${secondaryEntityName}`;
};
