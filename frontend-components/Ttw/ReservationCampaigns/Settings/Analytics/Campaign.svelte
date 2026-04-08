<script lang="ts">
  import {CAMPAIGN_ANALYTICS} from 'Utility/ttw/campaignUtility';
  import Item from 'Components/Ttw/ReservationCampaigns/Settings/Analytics/Item.svelte';
  import {analytics} from 'Store/ttw/campaignStore';
  import Card from 'Catalyst/components/Card/Card.svelte';
</script>

<Card data-testid="card-campaign-analytics" class="w-full">
  <div class="pb-4">Campaign analytics</div>
  <div class="flex gap-2 w-full justify-between">
    {#each Object.entries(CAMPAIGN_ANALYTICS) as [key, value]}
      <Item analytic={$analytics.campaignAnalytics} item={value} {key} />
    {/each}
  </div>
</Card>
