<script lang="ts">
  import {currentCampaign} from 'Store/ttw/campaignStore';
  import OverviewForm from 'Components/Ttw/ReservationCampaigns/Settings/Overview/OverviewForm.svelte';
  import OverviewDetails from 'Components/Ttw/ReservationCampaigns/Settings/Overview/OverviewDetails.svelte';
  import {CampaignState} from 'Types/Ttw/TtwTypes';

  let edit: boolean = false;
</script>

<div data-testId="overview-container">
  {#if $currentCampaign.state === CampaignState.DRAFT || edit}
    <OverviewForm bind:edit />
  {:else}
    <OverviewDetails bind:edit />
  {/if}
</div>
