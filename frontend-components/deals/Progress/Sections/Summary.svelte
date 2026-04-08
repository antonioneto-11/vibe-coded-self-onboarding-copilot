<script lang="ts">
  import Spinner from 'Components/Common/Spinner.svelte';
  import {getSummaryData} from 'Utility/deals/progress/summary';
  import {dealId} from 'Store/deals/progress/progressStore';
  import SummaryRow from 'Components/deals/Progress/Sections/SummaryRow.svelte';
</script>

<div class="summary-container">
  <h2 class="box-title">Summary</h2>
  {#await getSummaryData($dealId)}
    <Spinner size="md" />
  {:then data}
    <div class="summary-sections" data-testid="summary-sections">
      <div class="summary-section">
        <SummaryRow item={data.investmentProceeds} />
        <SummaryRow item={data.feesAndAdjustments} />
        <div class="summary-divider" data-testid="section-divider" />
        <SummaryRow item={data.totalProceeds} />
      </div>
      <div class="summary-section">
        <SummaryRow item={data.processingFees} />
        <SummaryRow item={data.invoiceDeductions} />
        {#if data.accountsReceivable.value}
          <SummaryRow item={data.accountsReceivable} />
        {/if}
        {#if data.upcomingAdspend.value}
          <SummaryRow item={data.upcomingAdspend} />
        {/if}
        {#if data.otherReserves.value}
          <SummaryRow item={data.otherReserves} />
        {/if}
        <SummaryRow item={data.holdback} />
        <div class="summary-divider" data-testid="section-divider" />
        <SummaryRow item={data.paidOut} />
        <SummaryRow
          item={{
            ...data.availableForPayout,
            value: Math.max(data.availableForPayout.value, 0),
          }}
        />
      </div>
    </div>
  {:catch}
    <p class="summary-error">The summary section couldn't be loaded.</p>
  {/await}
</div>

<style lang="scss">
  .summary-container {
    display: flex;
    flex-direction: column;
    width: 100%;
  }

  .summary-sections {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .box-title {
    color: #7d7d7d;
    font-size: 1.125rem;
    font-style: normal;
    font-weight: 400;
    line-height: 1.75rem;
    padding-bottom: 1.5rem;
  }

  .summary-error {
    color: #4c4c4c;
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.25rem;
  }

  .summary-section {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .summary-divider {
    height: 0.0625rem;
    align-self: stretch;
    background: #d9d9d9;
  }
</style>
