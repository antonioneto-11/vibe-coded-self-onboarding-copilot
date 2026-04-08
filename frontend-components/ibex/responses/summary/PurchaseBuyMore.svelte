<script lang="ts">
  import type {Transaction as Purchase} from 'Store/InvestorDashboardStore';

  import type {Summary} from 'Types/SummaryPage/summary';
  import type {Investor} from 'Types/SummaryPage/investor';

  import CompleteInvestment from './BuyMore/CompleteInvestment.svelte';
  import InvestMore from './BuyMore/InvestMore.svelte';

  export let summary: Summary;
  export let investor: Investor;
  export let purchase: Purchase;
</script>

{#if summary?.reinvestmentDetails?.reinvestmentPossible}
  {#if !summary.reinvestmentDetails.fundingCompleted}
    <CompleteInvestment {summary} {investor} {purchase} />
  {:else if !summary.reinvestmentDetails.anotherOpenedInvestment}
    <InvestMore {summary} />
  {/if}
{/if}
