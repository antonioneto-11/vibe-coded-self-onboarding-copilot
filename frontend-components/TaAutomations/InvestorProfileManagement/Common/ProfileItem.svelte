<script lang="ts">
  import {entitiesProfile} from 'Utility/checkoutFlow/investorProfile';
  import {entity, selectedProfileId} from 'Store/ibex/checkouts/profileStore';
  import {getName, getNameLabel} from 'Utility/taAutomations/investorProfiles';
  import {type Profile} from 'Store/investorProfile/profilesStore';
  import {createEventDispatcher} from 'svelte';
  import ProfileTypeBadge from './ProfileTypeBadge.svelte';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let profile: Profile;

  const dispatchEvent = createEventDispatcher();

  const [primaryEntity, secondaryEntity] = entitiesProfile(profile);

  let itemSelected: boolean = false;

  $: itemSelected = profile.id === $selectedProfileId;

  const setProfileId = async (id: number) => {
    await entity.getProfile(id);
    selectedProfileId.set(id);
    dispatchEvent('click');
  };
</script>

<div
  class="{itemSelected
    ? 'bg-[#f5f8fd]'
    : 'bg-inherit'} hover:bg-[#f5f8fd] d-flex flex-col p-2 rounded-lg"
  data-testid="investor-profile-name-{profile.id}"
  use:accessibilityClick={() => setProfileId(profile.id)}
>
  <div>
    <ProfileTypeBadge profileType={profile.type} />
  </div>
  <div
    class="flex-1 flex gap-2 justify-start font-medium text-[#526582] text-sm"
  >
    {getNameLabel(getName(primaryEntity), getName(secondaryEntity))}
  </div>
</div>
