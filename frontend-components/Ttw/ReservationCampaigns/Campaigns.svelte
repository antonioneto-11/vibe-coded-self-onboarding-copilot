<script lang="ts">
  import {getContext} from 'svelte';
  import ActionButton from 'Components/Ttw/Common/ActionButton.svelte';
  import CampaignIcon from 'Components/Common/icons/CampaignIcon.svelte';
  import CampaignCard from 'Components/Ttw/ReservationCampaigns/CampaignCard.svelte';
  import {
    createCampaign,
    campaignList,
    currentCampaign,
  } from 'Store/ttw/campaignStore';
  import type {AppContext} from 'Store/sveltekit/store';
  import {postViewHistoryItems} from 'Utility/fetchViewHistoryItems';
  import {getCurrentUserId} from 'Utility/document';
  import {navLinksStore} from 'Store/navLinksStore';
  import {selectedPrimaryNavLabelStore} from 'Components/Common/SideNavigationMenu/navigationMenu/navigationMenuStore';

  const {redirectTo}: AppContext = getContext('sveltekit');
  const buttonText = 'Start reservation campaign';
  let isLoading: boolean = false;

  const onHandleStartCampaign = async () => {
    isLoading = true;
    const createResponse = await createCampaign();

    if (createResponse) {
      await postViewHistoryItems(
        getCurrentUserId(),
        'ttw_campaign',
        $currentCampaign.id
      );
      redirectTo(`campaigns/${$currentCampaign.id}/settings/overview`);
    }

    await navLinksStore.fetchNavLinks();
    selectedPrimaryNavLabelStore.set('Campaign');
    isLoading = false;
  };
</script>

{#if $campaignList.length === 0}
  <div class="center-container">
    <CampaignIcon />
    <h2 class="campaign centered-header">Start your reservation campaign</h2>
    <h4 class="campaign centered-sub-header">
      Reservations are a great way to engage with your community prior to a
      raise. Start your first reservation campaign now.
    </h4>

    <ActionButton
      content={buttonText}
      testId="start-campaign"
      onClickHandler={onHandleStartCampaign}
      {isLoading}
    />
  </div>
{:else}
  <div class="existing-campaign-wrapper">
    {#each $campaignList as campaign (campaign.id)}
      <CampaignCard {campaign} />
    {/each}
  </div>
{/if}

<style lang="scss">
  .center-container {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    max-width: 510px;
    height: 50vh;
    margin: auto;
    color: #475467;
  }

  .existing-campaign-wrapper {
    display: flex;
    flex-wrap: wrap;
    gap: 1rem;
    padding: 1rem 0 0 1rem;
    flex-direction: column;
    align-items: center;

    @media only screen and (min-width: 920px) {
      flex-direction: row;
      align-items: flex-start;
    }
  }

  .campaign {
    text-align: center;
  }

  .centered-header {
    font-size: 1.5rem;
    font-weight: 500;
    line-height: 2rem;
  }

  .centered-sub-header {
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5rem;
  }
</style>
