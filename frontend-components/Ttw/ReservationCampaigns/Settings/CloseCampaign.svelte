<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import {Menu} from 'Catalyst/components/Menu';
  import {MenuItemDefault} from 'Catalyst/components/MenuItemDefault';
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import Notifications from 'Components/Common/Notifications.svelte';
  import {closeCampaign, currentCampaign} from 'Store/ttw/campaignStore';
  import {CampaignState} from 'Types/Ttw/TtwTypes';

  let dropdownOpen: boolean = false;
  let open: boolean = false;

  const handleDropdownChange = (event: CustomEvent): void => {
    dropdownOpen = event.detail;
  };

  const handleCloseCampaign = async (): Promise<void> => {
    await closeCampaign();
    open = false;
  };
</script>

<Notifications />
<Icon
  density="default"
  class="cursor-pointer"
  name={dropdownOpen ? 'expand_less' : 'expand_more'}
  size="20dp"
/>
<Menu style="default" on:show={handleDropdownChange}>
  {#if $currentCampaign.state === CampaignState.LAUNCHED}
    <MenuItemDefault
      label="Close campaign"
      leadingIcon="cancel"
      on:click={() => (open = true)}
    />
  {/if}
</Menu>

<Modal bind:open size="sm" title="Close reservation campaign">
  <svelte:fragment slot="body">
    <p class="m-10">
      This will end the reservation round. Are you sure you want to end the
      reservation campaign now?
    </p>
  </svelte:fragment>
  <svelte:fragment slot="footer">
    <Button
      label="End campaign"
      size="lg"
      class="text-white bg-red-600 hover:bg-red-700 active:bg-red-800"
      on:click={handleCloseCampaign}
    />
  </svelte:fragment>
</Modal>
