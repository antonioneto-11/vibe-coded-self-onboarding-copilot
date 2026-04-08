<script lang="ts">
  import {getContext} from 'svelte';
  import type {AppContext} from 'Store/sveltekit/store';
  import {Badge} from 'Catalyst/components/Badge';
  import {campaignStateMap} from 'Store/ttwStore';
  import {
    type CampaignAnalyticsResponse,
    CampaignState,
    type TtwCampaign,
  } from 'Types/Ttw/TtwTypes';
  import {humanShortDate} from 'Utility/formatters/dates';
  import {settingsStore} from 'Store/ttw/settingSteps';
  import {currentCampaign} from 'Store/ttw/campaignStore';
  import {navLinksStore} from 'Store/navLinksStore';
  import {getCurrentUserId} from 'Utility/document';
  import {postViewHistoryItems} from 'Utility/fetchViewHistoryItems';
  import DefaultCampaignThumbnail from '../../../../assets/images/default-campaign-thumbnail.png';
  import CampaignCardItem from 'Components/Ttw/ReservationCampaigns/CampaignCardItem.svelte';
  import {getCampaignCardDetails, Sections} from 'Utility/ttw/campaignUtility';
  import {selectedSideNavOptionStore} from 'Components/Common/SideNavigationMenu/navigationMenu/navigationMenuStore';

  export let campaign: TtwCampaign;

  const {redirectTo}: AppContext = getContext('sveltekit');

  const campaignAnalytics: CampaignAnalyticsResponse = campaign.analytics;

  const {badgeType, badgeText, buttonText, displayIcon, showLaunchDate} =
    campaignStateMap[campaign.state];

  const onResume = (): void => {
    const index = settingsStore.nextIncompleteStepIndex();
    const nextStep = $settingsStore[index];

    redirectTo(`campaigns/${campaign.id}/settings/${nextStep.name}`);
  };

  const onClick = async (): Promise<void> => {
    currentCampaign.set(campaign);
    settingsStore.initialize();

    if (campaign.state === CampaignState.DRAFT) {
      onResume();
    } else if (campaign.state === CampaignState.LAUNCHED) {
      await postViewHistoryItems(
        getCurrentUserId(),
        'ttw_campaign',
        campaign.id
      );
      await navLinksStore.fetchNavLinks();
      redirectTo(`campaigns/${campaign.id}/analytics`);
    }
    await navLinksStore.fetchNavLinks();

    selectedSideNavOptionStore.set({
      primaryNavOptionLabel: 'Campaign',
      secondaryNavOptionLabel:
        campaign.state === CampaignState.DRAFT
          ? 'launchChecklistProgress'
          : Sections.OVERVIEW,
    });
  };

  const cardDetails = getCampaignCardDetails(campaignAnalytics);

  $: draftCampaign = campaign.state === CampaignState.DRAFT;
  $: showAnalytics = !draftCampaign;
  $: thumbnailSource = draftCampaign
    ? DefaultCampaignThumbnail
    : campaign.thumbnail;
</script>

<div class="campaign-container" data-testId="existing-campaign-container">
  <div class="campaign-state">
    <Badge label={badgeText} leadingIcon={displayIcon} semantic={badgeType} />

    {#if showLaunchDate}
      <Badge label={humanShortDate(campaign.launchDate)} semantic="neutral" />
    {/if}
  </div>

  <div class="thumbnail-section" data-testId="thumbnail-image-section">
    <img
      class="thumbnail"
      src={thumbnailSource}
      alt="Campaign default thumbnail"
      data-testId={draftCampaign ? 'default-thumbnail' : 'thumbnail'}
    />
  </div>

  <div class="reservation-title">
    {campaign.name}
  </div>

  <div class="reservation-info" data-testId="reservation-info-section">
    <div class="info-section">
      {#each Object.keys(cardDetails) as key}
        <CampaignCardItem
          name={key}
          title={cardDetails[key].title}
          value={showAnalytics ? cardDetails[key].value : null}
        />
      {/each}
    </div>
  </div>

  <div class="action-button">
    <button
      class="submit-button"
      data-testid="component-action-button"
      on:click={onClick}
    >
      {buttonText}
    </button>
  </div>
</div>

<style lang="scss">
  .campaign-container {
    display: flex;
    width: 100%;
    max-width: 21.25rem;
    padding: 1rem;
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    border-radius: 1rem;
    border: 1px solid #eaecf0;
    background: #fafaf9;
  }

  .campaign-state {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
  }

  .thumbnail-section {
    display: flex;
    height: 12.5rem;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    align-self: stretch;
    border-radius: 0.5rem;
    border: 1px solid #eaecf0;
    background: #fff;
  }

  .reservation-title {
    color: #1d2939;
    font-size: 1.125rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.75rem;
  }

  .reservation-info {
    display: flex;
    padding: 0.5rem 0rem;
    align-items: flex-start;
    gap: 1rem;

    .info-section {
      display: flex;
      flex-direction: row;
      font-weight: 500;
      gap: 1rem;
      align-self: stretch;
      flex-wrap: wrap;
    }
  }

  .action-button {
    display: flex;
    width: 100%;

    .submit-button {
      padding: 0.625rem 1.25rem;
      justify-content: center;
      align-items: center;
      gap: 0.5rem;
      align-self: stretch;
      border-radius: 624.9375rem;
      background: #29a197;
      color: #fff;
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.25rem;
      width: 100%;
    }
  }

  .thumbnail {
    height: 12.5rem;
    object-fit: contain;
    width: 100%;
  }
</style>
