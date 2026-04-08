import {get} from 'svelte/store';

import {steps} from 'Store/investorProfile/currentStepStore';
import {EntityTypes} from 'Store/investorProfile/profilesStore';
import type {BaseEntity} from 'Store/investorProfile/entityStore';
import {
  entity as entityStore,
  selectedProfileId,
} from 'Store/ibex/checkouts/profileStore';

import {stepByEntityType} from 'Utility/checkoutFlow/contactInformation/selectEntity';

const supportedSwitches = Object.freeze([
  {from: EntityTypes.MANAGED, to: EntityTypes.INDIVIDUAL},
]);

const isSupportedSwitch = (from: EntityTypes, to: EntityTypes): boolean => {
  return supportedSwitches.some(
    switchOptions => switchOptions.from === from && switchOptions.to === to
  );
};

const getSubcategoryData = (type: EntityTypes): BaseEntity => {
  const entity = get(entityStore);

  switch (type) {
    case EntityTypes.MANAGED:
      return get(entity.beneficiary);
    default:
      return null;
  }
};

const switchProfiles = async (options: {
  from: EntityTypes;
  to: EntityTypes;
}): Promise<void> => {
  const {from, to} = options;

  if (from === to) return;

  if (!isSupportedSwitch(from, to)) return;

  // Updates the entity with the selected profile
  entityStore.update(e => {
    const subcategoryPayload = getSubcategoryData(from);

    return {
      ...e,
      ...subcategoryPayload,
      caAccreditedCategory: e.caAccreditedCategory || null,
      type: to,
    };
  });

  // Reset the selected profile id, so that the system will create a new profile
  selectedProfileId.set(null);

  // Create the new profile
  await entityStore.createProfileAndUpdateStore();

  // Update the Contact Information section according to the new entity type
  const step = stepByEntityType(to);
  steps.set([step]);
};

export default switchProfiles;
