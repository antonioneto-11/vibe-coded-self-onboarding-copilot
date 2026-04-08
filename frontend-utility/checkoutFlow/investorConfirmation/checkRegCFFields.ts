import type {Entity} from 'Store/investorProfile/entityStore';

export const isRequiredRegCFFieldMissing = (
  hasPriorOfferings: boolean,
  entity: Entity
): boolean => {
  return hasPriorOfferings
    ? !entity.income || !entity.netWorth || !entity.regCFPriorOfferingsAmount
    : !entity.income || !entity.netWorth;
};
