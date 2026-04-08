<script lang="ts">
  import PurchaseRow from 'Components/Engage/Purchases/PurchaseRow.svelte';
  import InvestmentInProgressRow from 'Components/Engage/Purchases/InvestmentInProgressRow.svelte';
  import InvestmentSummaryCard from 'Components/Engage/InvestmentSummary/InvestmentSummaryCard.svelte';
  import type {
    Purchase,
    InvestmentSummary,
    InvestmentInProgress,
  } from 'Store/engageStore';

  export let purchases: Array<Purchase>;
  export let investmentSummary: InvestmentSummary | null = null;
  export let investmentsInProgress: Array<InvestmentInProgress> = [];
</script>

<InvestmentSummaryCard {investmentSummary} />

{#if investmentsInProgress.length > 0}
  <div
    class="investments-in-progress container"
    data-testid="investments-in-progress"
  >
    <h3 class="section-title">Investments in progress</h3>
    <div class="investments-list">
      {#each investmentsInProgress as investment}
        <InvestmentInProgressRow {investment} />
      {/each}
    </div>
  </div>
{/if}

<div class="body-purchases container" data-testid="main-purchases">
  {#each purchases as purchase}
    <div class="row">
      <PurchaseRow {purchase} />
    </div>
  {/each}
</div>

<style lang="postcss">
  .investments-in-progress {
    max-width: 58.75rem;
    width: auto;
    margin: auto;
    margin-top: 2rem;
    background-color: #ffffff;
    padding: 1.5rem;
    border-radius: 1rem;
  }

  .section-title {
    font-size: 1.125rem;
    font-weight: 600;
    color: #262626;
    margin-bottom: 1rem;
  }

  .investments-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .body-purchases {
    display: flow-root;
    max-width: 58.75rem;
    width: auto;
    height: auto;
    margin: auto;
    position: relative;
    margin-top: 2rem;
    margin-bottom: 1.875rem;

    & .wrapper {
      margin-top: 1.25rem;
      text-align: center;
      font-size: 0.875rem;
    }
  }
</style>
