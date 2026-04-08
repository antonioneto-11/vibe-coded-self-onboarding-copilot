<script lang="ts">
  import {Stages} from 'Utility/taAutomations/stages';
  import {profilesStore} from 'Store/investorProfile/profilesStore';
  import {entity, selectedProfileId} from 'Store/ibex/checkouts/profileStore';
  import {
    currentStage,
    actionButtonsVisible,
    newProfileButtonDisabled,
  } from 'Store/taAutomations/investorProfileManagement';
  import {defaultEntity} from 'Store/investorProfile/entityStore';
  import {Icon} from 'Catalyst/components/Icon';
  import {Button} from 'Catalyst/components/Button';
  import ProfileItem from 'Components/TaAutomations/InvestorProfileManagement/Common/ProfileItem.svelte';

  const handleNewProfile = (): void => {
    selectStage(Stages.NEW_PROFILE);
    newProfileButtonDisabled.set(true);
  };

  const selectStage = (newStage: Stages): void => {
    if (newStage === Stages.NEW_PROFILE) {
      actionButtonsVisible.set(false);
      selectedProfileId.set(null);
      entity.set({...defaultEntity(), email: userEmail});
    }

    currentStage.set(newStage);
  };

  export let userEmail: string;
</script>

{#if $profilesStore.length === 0 && $currentStage === null}
  <div
    class="w-full h-full flex flex-col items-center justify-center space-y-4"
  >
    <div class="w-1/2 flex flex-col items-center justify-center">
      <Icon name="crowdsource" size="48dp" class="text-[#2E9990]" />
      <p class="text-center text-2xl text-gray-800 font-[500] py-2">
        Create your first investor profile
      </p>
      <p class="text-center text-base text-gray-600 font-[400] pb-4">
        Start investing with us and be part of Dealmaker investor community.
        Create your first investor profile now.
      </p>
      <Button
        style="filled"
        label="Create an investor profile"
        size="lg"
        on:click={handleNewProfile}
      />
    </div>
  </div>
{:else}
  <div class="w-72 px-4 pt-4 pb-6 flex flex-col items-stretch">
    <Button
      style="tonal"
      label="Create new profile"
      leadingIcon="add"
      size="md"
      disabled={$newProfileButtonDisabled}
      on:click={() => selectStage(Stages.NEW_PROFILE)}
    />
    <div class="py-2">
      {#each $profilesStore as profile}
        {#key $profilesStore}
          <ProfileItem
            {profile}
            on:click={() => selectStage(Stages.EXISTING_PROFILE)}
          />
        {/key}
      {/each}
    </div>
  </div>
{/if}
