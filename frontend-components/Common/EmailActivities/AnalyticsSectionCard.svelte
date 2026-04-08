<script lang="ts">
  import AnalyticsCard from 'Components/Common/EmailActivities/AnalyticsCard.svelte';

  export let section = [];
  export let sectionTitle = '';
  export let sectionId = '';
  export let dataTestId = '';
  export let rounded: boolean = false;
  export let labelMap: object = {};
  export let store;
</script>

<div
  class="py-2 bg-gray-50 scroll-mt-[55px]"
  class:rounded-b-2xl={rounded}
  data-testid={dataTestId}
  id={sectionId}
>
  <span class="px-4 text-xs text-[#98a2b3] font-medium">{sectionTitle}</span>
  {#each section as prop}
    <AnalyticsCard
      kind={prop}
      label={labelMap[prop]?.mainText || labelMap[prop]}
      stats={store[prop]}
      dataTestId={`${prop}-analytics-card`}
    />
  {/each}
</div>
