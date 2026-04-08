<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import {Menu} from 'Catalyst/components/Menu';
  import ProfileTypeBadge from 'Components/TaAutomations/InvestorProfileManagement/Common/ProfileTypeBadge.svelte';
  import type {ProfileWithPurchases} from 'Store/taAutomations/purchases';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let profiles: ProfileWithPurchases[] = [];
  export let profileId: number;

  let dropdownOpen: boolean = false;

  $: selectedProfile = profiles[0];
  $: profileId = selectedProfile.id;

  const handleDropdownChange = (event: CustomEvent) => {
    dropdownOpen = event.detail;
  };

  const selectProfile = (profile: ProfileWithPurchases) => {
    selectedProfile = profile;
    profileId = profile.id;
    dropdownOpen = false;
  };
</script>

<div
  class="flex items-center px-4 py-3 mb:w-80 basis-[35%] rounded-2xl gap-4 bg-[#F9FAFB]"
  data-testid="investor-profiles-dropdown"
>
  <div class="flex flex-col flex-1 gap-1 items-start">
    <ProfileTypeBadge profileType={selectedProfile?.type} />
    <span
      class="text-sm font-medium text-[#1D2939]"
      data-testid="investor-profile-name">{selectedProfile?.name}</span
    >
  </div>
  <div class="cursor-pointer" data-testid="dropdown-button">
    <Icon
      density="default"
      name={dropdownOpen ? 'expand_less' : 'expand_more'}
      size="20dp"
    />
  </div>
</div>
<Menu
  style="default"
  on:show={handleDropdownChange}
  bind:open={dropdownOpen}
  class="w-80 p-2 bg-[#F9FAFB]"
>
  {#each profiles as profile}
    <li
      class="flex items-center p-2 w-full gap-2 rounded-lg hover:bg-[#F5F8FD] hover:cursor-pointer"
      use:accessibilityClick={() => selectProfile(profile)}
      data-testid={`menu-item-${profile.id}`}
    >
      <p
        class="text-sm font-medium text-[#526582] truncate flex-1"
        data-testid="menu-item-investor-profile-name"
      >
        {profile.name}
      </p>
      <ProfileTypeBadge profileType={profile.type} />
    </li>
  {/each}
</Menu>
