<script lang="ts">
  import {Menu} from 'Catalyst/components/Menu';
  import {MenuItemDefault} from 'Catalyst/components/MenuItemDefault';
  import {NavTitleDefault} from 'Catalyst/components/NavTitleDefault';
  import {NavTitleDeal} from 'Catalyst/components/NavTitleDeal';
  import {Modal} from 'Catalyst/components/Modal';
  import {Button} from 'Catalyst/components/Button';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import CloseCampaign from 'Components/Ttw/ReservationCampaigns/Settings/CloseCampaign.svelte';
  import type {PrimaryNavOption} from 'Catalyst/components/Navigation';
  import {amendDeal, archiveDeal} from 'Utility/dealActions';
  import {
    currentCampaign,
    dropdownBadgeData,
    campaignTitle,
  } from 'Store/ttw/campaignStore';
  import {CampaignState} from 'Types/Ttw/TtwTypes';

  export let selectedPrimaryNavOption: PrimaryNavOption;
  export let isTtwContext: boolean = false;

  let isArchiveDealModalOpen = false;

  if (isTtwContext) {
    campaignTitle.set($currentCampaign.name);
  }
</script>

{#if selectedPrimaryNavOption && ('groups' in selectedPrimaryNavOption || 'launchChecklistProgress' in selectedPrimaryNavOption)}
  {#if selectedPrimaryNavOption.header.type === 'assetTitle'}
    <NavTitleDeal
      {...selectedPrimaryNavOption.header}
      badge={selectedPrimaryNavOption.header.badge}
    />

    {#if selectedPrimaryNavOption.header.isTrigger}
      <Menu style="default">
        {#if selectedPrimaryNavOption.header.canEditDeal}
          <MenuItemDefault
            label="Edit deal"
            leadingIcon="edit"
            on:click={amendDeal}
          />
        {/if}
        {#if selectedPrimaryNavOption.header.canEndDeal}
          <MenuItemDefault
            label="End deal"
            leadingIcon="check_circle"
            on:click={() => (isArchiveDealModalOpen = true)}
          />
        {/if}
      </Menu>
    {/if}
  {:else}
    <div class="inline-flex justify-center">
      <NavTitleDefault
        {...selectedPrimaryNavOption.header}
        label={isTtwContext
          ? ($campaignTitle ?? '')
          : selectedPrimaryNavOption.label}
        badge={isTtwContext
          ? dropdownBadgeData[$currentCampaign.state]?.label
          : selectedPrimaryNavOption.header.badge}
        badgeSemantic={isTtwContext
          ? dropdownBadgeData[$currentCampaign.state]?.semantic
          : selectedPrimaryNavOption.header.badgeSemantic}
        showDotIcon={isTtwContext &&
          $currentCampaign.state === CampaignState.LAUNCHED}
        showDefaultSlotsIcon={!isTtwContext}
      />
      {#if isTtwContext && $currentCampaign.state === CampaignState.LAUNCHED}
        <div class="items-left mt-2" data-testId="close-campaign">
          <CloseCampaign />
        </div>
      {/if}
    </div>
  {/if}
{/if}

<CatalystApp>
  <Modal
    bind:open={isArchiveDealModalOpen}
    title="Do you want to end the deal?"
    size="xs"
  >
    <svelte:fragment slot="body">
      <p class="p-6 text-base text-[#777777]">
        Investors can’t make any investments in deals that are not active. Are
        you sure you want to end the deal?
      </p>
    </svelte:fragment>

    <svelte:fragment slot="footer">
      <Button
        class="flex-auto w-full"
        label="Cancel"
        style="outlined"
        on:click={() => (isArchiveDealModalOpen = false)}
      />
      <Button
        class="flex-auto w-full"
        label="End deal"
        on:click={archiveDeal}
      />
    </svelte:fragment>
  </Modal>
</CatalystApp>
