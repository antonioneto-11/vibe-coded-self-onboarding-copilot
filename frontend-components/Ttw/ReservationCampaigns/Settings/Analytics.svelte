<script lang="ts">
  import CampaignAnalytics from 'Components/Ttw/ReservationCampaigns/Settings/Analytics/Campaign.svelte';
  import ReservationFunnel from 'Components/Ttw/ReservationCampaigns/Settings/Analytics/ReservationFunnel.svelte';
  import TotalReservations from 'Components/Ttw/ReservationCampaigns/Settings/Analytics/TotalReservations.svelte';
  import EmailsAnalytics from 'Components/Ttw/ReservationCampaigns/Settings/Analytics/EmailsAnalytics.svelte';
  import {currentCampaign} from 'Store/ttw/campaignStore';
  import Spinner from 'Components/Common/Spinner.svelte';
  import ReservationByChannel from 'Components/Ttw/ReservationCampaigns/Settings/Analytics/ReservationByChannel.svelte';
  import {getCampaignAnalytics} from 'Utility/ttw/campaignUtility';
</script>

{#await getCampaignAnalytics()}
  <div data-testId="campaign-analytics-spinner">
    <Spinner />
  </div>
{:then}
  <div class="analytics-component" data-testId="analytics-component">
    <CampaignAnalytics />
    <TotalReservations />

    <div class="component graphs">
      <ReservationByChannel />
      <ReservationFunnel />
    </div>
  </div>
{/await}

<div class="email-analytics-wrapper" data-testId="email-analytics-section">
  <EmailsAnalytics campaignId={$currentCampaign.id} />
</div>

<style lang="scss">
  .analytics-component {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    align-items: center;
    max-width: 45rem;
    margin: 0 auto;

    & :global(.analytics .header) {
      color: #354764;
    }

    & :global(.analytics .header .title) {
      font-size: 18px;
      line-height: 28px;
      font-weight: 500;
    }
  }

  .component {
    width: 100%;
    border-radius: 1rem;
    border: 1px #eaecf5 solid;
    padding: 1.5rem;
    color: #354764;
  }

  .graphs {
    display: flex;
    gap: 1rem;
    border: none;
    padding: 0;
  }

  .email-analytics-wrapper {
    max-width: 45rem;
    margin: 1rem auto;
  }
</style>
