import type {Readable} from 'svelte/store';
import {get, writable} from 'svelte/store';
import type {EntityResponse} from 'Utility/investorCheckout/profileTypes';
import {entity} from 'Store/ibex/checkouts/profileStore';
import type {BaseEntity, Entity} from 'Store/investorProfile/entityStore';
import {
  baseEntity,
  buildBody,
  defaultEntity,
} from 'Store/investorProfile/entityStore';
import {
  firstName as setFirstName,
  lastName as setLastName,
} from 'Utility/checkoutFlow/contactInformation/investorNameUtility';
import {investor as investorStore} from 'Store/ibex/checkouts/investorCheckoutStore';
import {EntityTypes, profilesStore} from 'Store/investorProfile/profilesStore';
import {splitName} from 'Utility/investorFlow/splitName';
import type {TtwReservation} from 'Types/Ttw/TtwTypes';
import type {Investor} from 'Utility/investorFlow/entity';

const buildJointProfileByType = (type: EntityTypes): void => {
  const profile = profilesStore.filterByType(
    type
  )[0] as unknown as EntityResponse;

  entity.set({
    ...buildBody(profile),
    jointHolder: writable<BaseEntity>({...baseEntity}),
  });
};

type ParentEntityType = (Investor | TtwReservation | BaseEntity) & {
  phone?: string;
  phone_number?: string;
  user?: {phone?: string};
};

export const prefillWithNameAndPhone = (
  parentEntity: Readable<ParentEntityType>
): Partial<BaseEntity | TtwReservation> => {
  const entity = get(parentEntity);
  const name = entity?.name || '';
  const currentPhone =
    entity?.phone || entity?.phone_number || entity?.user?.phone;

  const [firstName, lastName] = splitName(name);

  return {
    firstName: setFirstName(firstName),
    lastName: setLastName(lastName),
    phoneNumber: currentPhone,
  };
};

const entityWithPrefilledNameAndPhone = (
  entity: Entity | BaseEntity
): Entity | BaseEntity => {
  if (profilesStore.isEmpty()) {
    return {...entity, ...prefillWithNameAndPhone(investorStore)};
  }
  return entity;
};

const defaultEntityWithPrefilledNameAndPhone = (): Entity => {
  return entityWithPrefilledNameAndPhone(defaultEntity());
};

const baseEntityWithPrefilledNameAndPhone = (): BaseEntity => {
  return entityWithPrefilledNameAndPhone(baseEntity);
};

const prefillJointProfiles = (): void => {
  const individualProfileCount = profilesStore.filterByType(
    EntityTypes.INDIVIDUAL
  ).length;

  if (individualProfileCount === 1) {
    buildJointProfileByType(EntityTypes.INDIVIDUAL);
  } else if (
    profilesStore.filterByType(EntityTypes.JOINT).length === 1 &&
    individualProfileCount === 0
  ) {
    buildJointProfileByType(EntityTypes.JOINT);
  } else {
    entity.set(defaultEntityWithPrefilledNameAndPhone());
    get(entity).jointHolder.set({...baseEntity});
  }
};

const prefillManagedProfile = (): void => {
  entity.set(defaultEntity());
  get(entity).beneficiary.set({...baseEntityWithPrefilledNameAndPhone()});
};

export const prefillProfiles = (type: EntityTypes): void => {
  if (type === EntityTypes.JOINT) {
    prefillJointProfiles();
  } else if (type === EntityTypes.MANAGED) {
    prefillManagedProfile();
  } else {
    entity.set(defaultEntityWithPrefilledNameAndPhone());
  }
};
