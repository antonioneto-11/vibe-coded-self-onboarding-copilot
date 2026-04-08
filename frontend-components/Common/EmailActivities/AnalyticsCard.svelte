<script lang="ts">
  import type {PlatformEmailsKinds} from 'Store/deals/settings/PlatformEmails/settingsStore';
  import type {TtwCampaignEmailKinds} from 'Store/ttw/emailsAnalyticsStore';
  import type {Stat as AnalyticsStat} from 'Types/EmailActivities/emailActivitiesTypes';
  import Stat from 'Components/Common/EmailActivities/Stat.svelte';

  export let kind: PlatformEmailsKinds | TtwCampaignEmailKinds | string;
  export let label: string = '';
  export let stats: AnalyticsStat;
  export let sectionId: string = '';
  export let dataTestId: string = '';
  export let includeTooltips: boolean = false;

  const notOverview = kind !== 'overview';
</script>

{#if notOverview}
  <div class="pt-3 pb-1 px-4 -mb-2 flex flex-wrap gap-4 bg-gray-50">
    <span class="text-xs text-[#475467] font-medium">{label}</span>
  </div>
{/if}
<div
  class="scroll-mt-[80px] pt-1 pb-3 px-4 -mb-2 flex flex-wrap gap-4"
  class:bg-gray-50={notOverview}
  data-testid={dataTestId}
  id={sectionId}
>
  {#each Object.keys(stats) as data}
    {@const dataItem = stats[data]}
    <Stat {...dataItem} statId={data} {notOverview} {includeTooltips} />
  {/each}
</div>
