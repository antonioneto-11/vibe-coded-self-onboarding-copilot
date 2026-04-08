<script lang="ts">
  import SocialProofing from 'Components/InvestorFlow/v2/Components/LeftContainer/SocialProofing.svelte';
  import {
    dealId as dealIdStore,
    fetchDeal,
    getSocialProofingData,
  } from 'Store/InvestorFlowStore';

  export let dealId: string;
  export let engagedInvestorsText: string | undefined = undefined;
  export let recentInvestorsText: string | undefined = undefined;
  export let totalInvestorsText: string | undefined = undefined;
  export let size: '20dp' | '24dp' | '32dp' | '40dp' | undefined = undefined;

  // Set the dealId in the store and load data
  dealIdStore.set(dealId);

  const loadData = async () => {
    await Promise.all([fetchDeal(), getSocialProofingData()]);
  };
</script>

{#await loadData()}
  <!-- Show nothing while loading -->
{:then}
  <SocialProofing
    {engagedInvestorsText}
    {recentInvestorsText}
    {totalInvestorsText}
    {size}
  />
{/await}
