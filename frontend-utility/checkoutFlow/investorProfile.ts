import {get} from 'svelte/store';
import {
  EntityTypes,
  PRIMARY_ENTITY_PATH,
  SECONDARY_ENTITY_PATH,
} from 'Store/investorProfile/profilesStore';
import type {Profile, BaseProfile} from 'Store/investorProfile/profilesStore';
import type {BaseEntity, Entity} from 'Store/investorProfile/entityStore';
import {dealType, investor} from 'Store/ibex/checkouts/investorCheckoutStore';

import {
  countryBlockReason,
  isCountryBlocked,
} from 'Utility/checkoutFlow/contactInformation/regionBlocks';

const supportedEntityTypes: Set<string> = new Set([
  EntityTypes.INDIVIDUAL,
  EntityTypes.JOINT,
  EntityTypes.CORPORATION,
  EntityTypes.TRUST,
]);

export const isSupportedType = (type: string): boolean => {
  const {isOm} = get(dealType);

  const currentlySupported = new Set(supportedEntityTypes);
  if (get(investor)?.enable_ira_profile)
    currentlySupported.add(EntityTypes.MANAGED);

  if (isOm && type === EntityTypes.TRUST)
    currentlySupported.delete(EntityTypes.TRUST);

  return type === '' || currentlySupported.has(type);
};

type EntityProfile = Profile | Entity;
type BaseEntityProfile = BaseProfile | BaseEntity;

/**
 * This function is used to retrieve the instance for country validation based on the provided profile.
 *
 * If the profile is a 'Profile' object, it returns the profile instance based on the profile type.
 * If the profile is an 'Entity' object, it returns the entity instance based on the entity type.
 *
 * @param profile - The profile or entity object. This object should contain the type and instance information.
 * @returns The decider of the profile or entity. If no specific instance is found, it returns the original profile.
 */
const getCountryDecider = (profile: EntityProfile): BaseEntityProfile => {
  const profileInstances = Object.freeze({
    [EntityTypes.INDIVIDUAL]: 'account_holder',
    [EntityTypes.JOINT]: 'primary_holder',
    [EntityTypes.CORPORATION]: 'corporation',
    [EntityTypes.TRUST]: 'trust_holder',
    [EntityTypes.MANAGED]: 'beneficiary',
  });

  const entityInstances = Object.freeze({
    [EntityTypes.MANAGED]: 'beneficiary',
  });

  const entityKey = entityInstances[profile?.type];
  const profileKey = profileInstances[profile?.type];

  // The check against the 'subscribe' property is necessary because the secondary levels of the entity object are a writable store.
  if (entityKey && profile[entityKey] && 'subscribe' in profile[entityKey])
    return get(profile[entityKey]);

  if (profileKey && profile[profileKey]) return profile[profileKey];

  return profile;
};

/**
 * Retrieves the country code from a given profile.
 *
 * @param profile - The profile object. This object should contain the type and instance information.
 * @returns The country code of the profile. If no country code is found, it returns an empty string.
 */
export const getCountryCode = (profile: EntityProfile) => {
  if (!profile) return '';

  const decider: BaseEntityProfile = getCountryDecider(profile);

  if ('countryCode' in decider) return decider?.countryCode;

  if ('address' in decider) return decider?.address?.country;

  return '';
};

export const isSupportedProfile = (profile: EntityProfile): boolean => {
  const {reason} = isCountryBlocked(getCountryCode(profile));
  const {isCountryUnsupported} = countryBlockReason(reason?.code);
  return isSupportedType(profile.type) && !isCountryUnsupported;
};

export const entitiesProfile = (profile: Profile): BaseProfile[] => {
  const primary: BaseProfile = profile?.[PRIMARY_ENTITY_PATH[profile.type]];
  const secondary: BaseProfile = profile?.[SECONDARY_ENTITY_PATH[profile.type]];

  return [primary, secondary];
};
