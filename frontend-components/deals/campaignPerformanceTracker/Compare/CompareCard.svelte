<script lang="ts">
  import {onMount} from 'svelte';
  import {Card} from 'Catalyst/components/Card';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {processMediaUrl} from 'Utility/file/mediaUrl';
  import type {CampaignRowData} from 'Utility/cpt/types';
  import {compareCardMetrics as metrics} from 'Utility/cpt/groupedCampaigns';
  import CardMetric from 'Components/deals/campaignPerformanceTracker/Compare/CardMetric.svelte';

  export let campaign: CampaignRowData;

  const title: string = campaign.group_entity_value;

  let imageUrl: string | null = null;
  let loadingImage = true;

  onMount(async () => {
    if (campaign.creative_url) {
      try {
        const result = await processMediaUrl(campaign.creative_url);
        imageUrl = result.isCreativeEmbeddable ? result.hotlinkUrl : null;
      } catch (error) {
        console.error('Failed to load creative URL:', error);
        imageUrl = null;
      }
    }
    loadingImage = false;
  });
</script>

<Card
  class="overflow-hidden w-full min-w-[260px] max-w-[300px]"
  fullWidthContent
>
  <div
    class="relative h-56 bg-gray-100 flex items-center justify-center overflow-hidden"
  >
    {#if loadingImage}
      <Spinner size="sm" />
    {:else if imageUrl}
      <img
        src={imageUrl}
        alt={title}
        class="w-full h-full object-contain"
        data-testid="compare-card-image"
      />
    {:else}
      <div class="flex flex-col items-center justify-center text-gray-400">
        <Icon name="image" size="48dp" />
      </div>
    {/if}
  </div>

  <div class="p-3">
    <h3
      class="font-semibold text-gray-900 text-sm mb-2 truncate"
      {title}
      data-testid="compare-card-title"
    >
      {title}
    </h3>

    <div class="flex flex-col">
      {#each metrics as metric}
        <CardMetric
          label={metric.label}
          value={Number(campaign[metric.key]) || 0}
          type={metric.type}
        />
      {/each}
    </div>
  </div>
</Card>
