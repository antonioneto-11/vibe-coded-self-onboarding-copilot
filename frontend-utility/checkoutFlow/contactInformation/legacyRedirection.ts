import type {Readable, Unsubscriber} from 'svelte/store';
import {readable} from 'svelte/store';
import {isSupportedProfile} from 'Utility/checkoutFlow/investorProfile';
import {
  unsupportedProfileId as unsupportedProfileIdStore,
  selectedProfileId,
} from 'Store/ibex/checkouts/profileStore';
import type {Profile} from 'Store/investorProfile/profilesStore';
import {profilesStore} from 'Store/investorProfile/profilesStore';
import type {Entity} from 'Store/investorProfile/entityStore';

interface RedirectInfo {
  /**
   * Whether or not the entity should be redirected to the legacy profile page.
   */
  redirect: boolean;

  /**
   * Relative URL to redirect to the legacy profile page.
   */
  url: string;
}

interface RedirectParams {
  entity?: Entity;
  selectedProfileId?: number;
  unsupportedProfileId?: number;
  profiles?: Profile[];
}

/**
 * This function checks if the selected profile is unsupported and redirects to the legacy profile page if necessary.
 * @param entity - The entity to check. This is an object that contains information about the selected profile.
 * @returns An object of type RedirectInfo containing a boolean that indicates whether a redirect is necessary and the redirect URL.
 */
// can keep the existing function but accept all values as params (profileStore is such an edge case that I would leave the get)
const redirectToLegacy = (storeValues: RedirectParams): RedirectInfo => {
  const {entity, selectedProfileId, unsupportedProfileId} = storeValues;
  const profileId = selectedProfileId || unsupportedProfileId;
  let entityType = entity?.type;
  let redirect = false;

  // Check if the selected profile is unsupported. If it is, set redirect to true.
  // If the user is trying to create a new profile that matches an unsupported profile, also set redirect to true.
  if (unsupportedProfileId) {
    redirect = true;
  } else {
    redirect = !isSupportedProfile(entity);
  }

  // If the entity type is not defined, find the type from the profiles store.
  // This case only happens when the user selects an unsupported profile, so we don't update the entityStore.
  if (!entityType) {
    const {profiles} = storeValues;
    entityType = profiles?.find(profile => profile.id === profileId)?.type;
  }

  return {
    redirect,
    url: `./profile/skip?type=${entityType}&profile_id=${profileId}`,
  };
};

/**
 * This store is a self-contained store that listens to the entity, selectedProfileId, unsupportedProfileId, and the profiles stores.
 * @param entity - The entity store is the most important one, as it contains the selected profile information.
 * @returns A readable store that contains the redirect information.
 */
const createRedirectStore = (
  entity: Readable<Entity>
): Readable<RedirectInfo> => {
  return readable<RedirectInfo>(undefined, set => {
    const storeValues: {
      entity?: Entity;
      selectedProfileId?: number;
      unsupportedProfileId?: number;
      profiles?: Profile[];
    } = {};

    // As the entity store is the most important one, we will recompute the redirect information whenever the entity store changes.
    const recompute = () => {
      if (storeValues.entity) {
        set(redirectToLegacy(storeValues));
      }
    };

    const subscribeAndRecompute = (store, key: keyof typeof storeValues) => {
      return store.subscribe(value => {
        storeValues[key] = value;
        recompute();
      });
    };

    const unsubscribers: Unsubscriber[] = [
      subscribeAndRecompute(selectedProfileId, 'selectedProfileId'),
      subscribeAndRecompute(unsupportedProfileIdStore, 'unsupportedProfileId'),
      subscribeAndRecompute(profilesStore, 'profiles'),

      // make the entity subscriber the last one, that way the store gets instantiated when all values are available
      subscribeAndRecompute(entity, 'entity'),
    ];

    return () => {
      unsubscribers.forEach(unsub => {
        unsub();
      });
    };
  });
};

export default createRedirectStore;
