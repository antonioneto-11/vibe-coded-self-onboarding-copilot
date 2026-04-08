<script lang="ts">
  import {onMount} from 'svelte';

  import LoadingSpinner from 'Components/ui/LoadingSpinner.svelte';
  import Header from 'Components/InvestorProfile/Header.svelte';
  import NavigationButton from 'Components/InvestorProfile/NavigationButton.svelte';
  import ProfileItem from './Profile/ProfileItem.svelte';

  import {profilesStore} from 'Store/investorProfile/profilesStore';
  import {selectedProfileId} from 'Store/investorProfile/selectedProfileIdStore';
  import {loading} from 'Store/loadingStore';
  import {InvestorProfileSteps} from 'Store/investorProfile/currentStepStore';
  import RightArrow from 'Components/Common/icons/RightArrow.svelte';
  import {steps} from 'Store/investorProfile/currentStepStore';

  export let dealId: number;
  export let currentUserId: number;

  onMount(async () => {
    await profilesStore.fetchProfiles(dealId, currentUserId);

    if ($profilesStore.length === 0)
      steps.set([InvestorProfileSteps.SELECT_TYPE]);
  });

  const onProfileSelect = async (profileId: number): Promise<void> => {
    loading.set(true);
    selectedProfileId.updateProfile(profileId);
  };
</script>

<div class="p-2" data-testid="profile-list">
  {#if $profilesStore.length > 0}
    <Header />

    {#each $profilesStore as profile}
      {#if profile.user_id === currentUserId}
        <ProfileItem {profile} on:click={() => onProfileSelect(profile.id)} />
      {/if}
    {/each}
    <div class="navigation-container">
      <NavigationButton
        sendTo={InvestorProfileSteps.SELECT_TYPE}
        isWhiteLabeled
      >
        <div>Create new profile <RightArrow /></div>
      </NavigationButton>
    </div>
  {:else}
    <LoadingSpinner />
  {/if}
</div>

<style lang="postcss">
  .navigation-container {
    margin-top: 1.5rem;
    color: #fff;

    & :global(svg) {
      stroke: white;
    }
  }
</style>
