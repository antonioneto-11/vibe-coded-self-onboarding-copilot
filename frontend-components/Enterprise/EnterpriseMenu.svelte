<script lang="ts">
  import Deals from 'Components/Enterprise/Deals/Deals.svelte';
  import Settings from 'Components/Enterprise/Settings/Settings.svelte';
  import Community from 'Components/Enterprise/Community/Community.svelte';
  import Analytics from 'Components/Enterprise/Analytics/Analytics.svelte';
  import type {TabsContent} from 'Store/enterpriseStore';

  export let currentTab: string;

  const tabs: TabsContent = {
    deals: Deals,
    settings: Settings,
    community: Community,
    analytics: Analytics,
    overview: Analytics,
    industry: Analytics,
    investorDetails: Analytics,
    raiseTrends: Analytics,
    demographics: Analytics,
    brokers: Analytics,
  };
</script>

<div>
  <svelte:component this={tabs[currentTab]} />
</div>
