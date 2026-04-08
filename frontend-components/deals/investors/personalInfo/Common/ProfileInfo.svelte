<script lang="ts">
  import HeaderField from 'Components/deals/investors/personalInfo/Common/HeaderField.svelte';
  import HoldersList from 'Components/deals/investors/personalInfo/Common/HoldersList.svelte';
  import {profileBadges} from 'Utility/deals/investors/personalInfo';
  import type {HolderInfo} from 'Utility/deals/investors/personalInfo';

  export let headerName: string;
  export let profileType: string;
  export let entityHolders: HolderInfo[] = [];
  export let maskPiiEnabled: boolean = false;
</script>

<div class="pb-2 profile-info" data-testId="{profileType}-component">
  <div class="header-container" data-testId="header-container">
    <HeaderField
      fullName={headerName}
      {profileType}
      badgeColor={profileBadges[profileType]}
    />
    <slot name="header-details" />
  </div>
  {#if entityHolders.length > 0}
    <HoldersList {entityHolders} {maskPiiEnabled} />
  {/if}
</div>

<style lang="scss">
  .header-container {
    display: flex;
    flex-direction: column;
  }

  .profile-info {
    padding-top: 1.5rem;
  }
</style>
