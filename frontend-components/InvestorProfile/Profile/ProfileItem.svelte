<script lang="ts">
  import {selectedProfileId} from 'Store/investorProfile/selectedProfileIdStore';
  import type {Profile} from 'Store/investorProfile/profilesStore';

  import Address from 'Components/InvestorProfile/Profile/Address.svelte';
  import Name from 'Components/InvestorProfile/Profile/Name.svelte';
  import RightAngleArrow from 'Components/Common/icons/RightAngleArrow.svelte';
  import Badge from 'Components/Common/Badge/Badge.svelte';
  import Cross from 'Components/InvestorProfile/Icons/Cross.svelte';
  import Checkmark from 'Components/InvestorProfile/Icons/Checkmark.svelte';

  export let profile: Profile;

  $: isAccredited =
    profile.us_accredited_category &&
    profile.us_accredited_category !== 'not_accredited';
</script>

<div
  class="row border rounded m-0 my-2 profile"
  on:click
  on:keydown
  role="button"
  tabindex="0"
  class:selected-profile={$selectedProfileId === profile.id}
  data-testid="profile-item-{profile.id}"
>
  <div class="col">
    <Name {profile} />
    <Address {profile} />
    {#if isAccredited}
      <div class="accredited-status-container" data-testid="accredited-status">
        <Badge text="Accredited" displayIcon="true">
          <Checkmark slot="icon" />
        </Badge>
      </div>
    {:else}
      <div
        class="accredited-status-container"
        data-testid="not-accredited-status"
      >
        <Badge text="Not Accredited" type="orange" displayIcon="true">
          <Cross slot="icon" />
        </Badge>
      </div>
    {/if}
  </div>
  <div class="col-0 d-flex align-items-center"><RightAngleArrow /></div>
</div>

<style lang="postcss">
  .profile {
    cursor: pointer;
    padding: 1rem 1rem 1rem 0;
    background: #ffffff;
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
  }
  .profile:hover {
    background-color: rgb(251, 251, 251);
  }
  .selected-profile {
    background-color: rgb(237, 237, 237);
  }
  .accredited-status-container {
    margin-top: 0.375rem;
  }
</style>
