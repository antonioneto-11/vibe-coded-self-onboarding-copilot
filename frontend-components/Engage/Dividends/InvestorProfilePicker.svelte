<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import {Icon} from 'Catalyst/components/Icon';
  import InvestorProfile from './InvestorProfile.svelte';
  import {
    investorRoleBadgeSemantics,
    selectedInvestorProfile,
    type InvestorProfile as InvestorProfileType,
  } from 'Store/engage/dividendsSetupStore';

  export let profiles: InvestorProfileType[];

  function selectProfile(profile: InvestorProfileType) {
    selectedInvestorProfile.set(profile);
  }

  function clearSelection() {
    selectedInvestorProfile.set(null);
  }
</script>

<div class="mx-6 mb-4">
  {#if $selectedInvestorProfile}
    <div
      class="flex items-center gap-3 bg-white px-4 py-3"
      data-testid="selected-investor-profile"
    >
      <span class="text-sm font-semibold text-gray-900 whitespace-nowrap">
        {$selectedInvestorProfile.name}
      </span>
      <Badge
        semantic={investorRoleBadgeSemantics[
          $selectedInvestorProfile.investorRole
        ]}
        size="sm"
        label={$selectedInvestorProfile.investorRole}
      />
      {#if profiles.length > 1}
        <button
          class="flex items-center justify-center bg-transparent border-none text-gray-500 cursor-pointer p-1 rounded hover:text-gray-700 hover:bg-gray-100"
          on:click={clearSelection}
          aria-label="Change investor profile"
          data-testid="edit-investor-profile-button"
        >
          <Icon name="edit" size="20dp" />
        </button>
      {/if}
    </div>
  {:else}
    <div class="flex flex-wrap gap-2 mx-2 mb-2">
      <p class="text-[0.8125rem] text-gray-400">
        Select the entity with active investments that will receive the
        dividends
      </p>
    </div>
    <div class="flex flex-wrap gap-2" data-testid="investor-profile-list">
      {#each profiles as profile (profile.id)}
        <InvestorProfile
          name={profile.name}
          investorRole={profile.investorRole}
          on:click={() => selectProfile(profile)}
        />
      {/each}
    </div>
  {/if}
</div>
