<script lang="ts">
  import {
    investorFunnelStore,
    isLoading,
  } from 'Store/deals/progress/progressStore';
  import {totalSum, numberFormat} from 'Utility/deals/progress/progressKinds';
  import {formattedAmount} from 'Utility/deals/formattedAmount';
  import Spinner from 'Components/Common/Spinner.svelte';

  $: numberOfInvestments = totalSum($investorFunnelStore.numberOfInvestments);
  $: investmentAmount = formattedAmount(
    '$',
    totalSum($investorFunnelStore.investmentAmount),
    ''
  );
</script>

<div class="in-funnel" data-testid="in-funnel">
  <span class="title" data-testid="in-funnel-title">In funnel</span>
  {#if $isLoading}
    <Spinner size="sm" />
  {:else}
    <span class="amount pt-1" data-testid="in-funnel-amount"
      >{investmentAmount}</span
    >
    <span class="investments" data-testid="in-funnel-investments"
      >{numberFormat(numberOfInvestments)} Investments</span
    >
  {/if}
</div>

<style lang="scss">
  .in-funnel {
    display: flex;
    flex-direction: column;
    font-style: normal;
    width: 100%;
  }

  .title {
    color: #7d7d7d;
    font-size: 1.125rem;
    font-weight: 400;
    line-height: 1.75rem;
  }

  .amount {
    color: #5e5e5e;
    font-size: 1.25rem;
    font-weight: 700;
    line-height: 1.75rem;
  }

  .investments {
    color: #919191;
    font-size: 0.875rem;
    font-weight: 600;
    line-height: 1.25rem;
  }
</style>
