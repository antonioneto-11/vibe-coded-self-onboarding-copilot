<script lang="ts">
  import AnalyticsCard from 'Components/Common/EmailActivities/AnalyticsCard.svelte';
  import {getEmailLabel} from 'Store/deals/settings/PlatformEmails/settingsStore';

  export let sections: string[] = [];
  export let sectionTitle = '';
  export let sectionId = '';
  export let dataTestId = '';
  export let labelMap: Record<string, string> = {};
  export let store;

  const getStepLabel = (section: string): string => {
    if (labelMap[section]) {
      return labelMap[section];
    }
    return getEmailLabel(section) || section;
  };
</script>

<div
  class="py-2 bg-gray-50 scroll-mt-[55px] border-b-0"
  data-testid={dataTestId}
  id={sectionId}
>
  <span
    class="px-4 text-xs text-[var(--palettes-slate-blue-350)] font-medium uppercase tracking-wider"
  >
    {sectionTitle}
  </span>
  <div class="ml-6 pl-4 border-l-2 border-[var(--palettes-neutral-75)]">
    {#each sections as section}
      {#if store[section]}
        <AnalyticsCard
          kind={section}
          label={getStepLabel(section)}
          stats={store[section]}
          dataTestId={`${section}-analytics-card`}
        />
      {/if}
    {/each}
  </div>
</div>
