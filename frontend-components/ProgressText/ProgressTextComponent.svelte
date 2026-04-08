<script lang="ts">
  import Spinner from 'Components/Common/Spinner.svelte';
  import {
    dealMetricsStore,
    getDealMetrics,
  } from 'Store/progress/dealProgressMetricsStore';
  import {dollarsToString} from 'Utility/formatters/currency';

  export let dealId: string;
</script>

{#await getDealMetrics(dealId)}
  <Spinner />
{:then}
  <div class="progress-text-card" role="group">
    <div class="progress-text-card-item">
      ${dollarsToString($dealMetricsStore.totalAmountRaised, {
        removeZeroCents: true,
      })}
      <span class="progress-text-card-item-subtext">
        Total Invested To Date
      </span>
    </div>
    <div class="progress-text-card-item add-border">
      {dollarsToString($dealMetricsStore.numberOfInvestors, {
        removeZeroCents: true,
      })}
      <span class="progress-text-card-item-subtext"> Number of Investors </span>
    </div>
    <div class="progress-text-card-item">
      {dollarsToString($dealMetricsStore.numberOfSharesSold, {
        removeZeroCents: true,
      })}
      <span class="progress-text-card-item-subtext"> Shares Sold </span>
    </div>
  </div>
{/await}

<style lang="scss">
  .progress-text-card {
    display: flex;
    border-radius: 1rem;
    justify-content: center;
    width: fit-content;
    background-color: var(--dm-bg-primary-color, var(--palettes-neutral-25));
  }

  .progress-text-card-item {
    display: flex;
    padding: 1.5rem;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    color: var(--dm-primary-color, var(--palettes-brand-color-400));
    font-family: var(--dm-font-family, Inter, sans-serif);
    font-size: 1.25rem;
    font-style: normal;
    font-weight: 700;
    line-height: 1.75rem;
  }

  .progress-text-card-item-subtext {
    color: var(--dm-text-primary-color, var(--palettes-neutral-925));
    font-family: var(--dm-font-family, Inter, sans-serif);
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 400;
    line-height: 1.25rem;
    text-align: center;
  }

  .add-border {
    border-right: 1px solid
      var(--dm-input-border-color, var(--palettes-neutral-100));
    border-left: 1px solid
      var(--dm-input-border-color, var(--palettes-neutral-100));
  }
</style>
