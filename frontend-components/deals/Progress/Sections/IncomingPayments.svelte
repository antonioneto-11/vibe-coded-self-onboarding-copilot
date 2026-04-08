<script lang="ts">
  import StakedBarChart from 'Catalyst/components/BarChart/StackedBar/StakedBarChart.svelte';
  import {
    incomingPayments,
    isLoading,
    currentKind,
    isSignatory,
  } from 'Store/deals/progress/progressStore';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {
    moneyFormat,
    numberFormat,
    getFormatByKind,
    totalSum,
    preparePayments,
    onClickCountersign,
    onFailure,
  } from 'Utility/deals/progress/progressKinds';
  import HorizontalBarChart from 'Catalyst/components/BarChart/Horizontal/HorizontalBarChart.svelte';
  import {messenger} from 'Utility/messenger';

  const onAction = action => {
    messenger().status || !$isSignatory ? action.detail.onClick() : onFailure();
  };

  $: PAYMENT_BREAKDOWN_ACTIONS = {
    Overfunded: null,
    'Funds in transit': null,
    'Pending review': null,
    'Pending closing': null,
    'Countersign ready': {
      label: 'Countersign',
      onClick: onClickCountersign,
      enabled: $isSignatory,
    },
    'Accepted funds': null,
  };

  const preparePaymentsHorizontalChart = data =>
    data.map(item => ({
      ...item,
      action: PAYMENT_BREAKDOWN_ACTIONS[item.label],
    }));

  $: paymentData = $incomingPayments[$currentKind]
    ? [preparePayments($incomingPayments[$currentKind])]
    : [{}];

  $: horizontalBarData = $incomingPayments[$currentKind]
    ? preparePaymentsHorizontalChart($incomingPayments[$currentKind])
    : [];
</script>

<div class="col-12">
  <span class="box-title row" data-testid="incoming-payments-title"
    >Incoming payments
  </span>
  {#if $isLoading}
    <Spinner size="sm" />
  {:else}
    <span class="amount-container row" data-testid="incoming-payments-amount">
      {moneyFormat(totalSum($incomingPayments.investmentAmount))}
    </span>
    <div
      class="investments_securities row"
      data-testid="incoming-payments-securities"
    >
      <span class="mr-2">
        <span class="bolder-text"
          >{numberFormat(totalSum($incomingPayments.numberOfInvestments))}</span
        > Investments
      </span>
      <span>
        <span class="bolder-text"
          >{numberFormat(totalSum($incomingPayments.numberOfSecurities))}</span
        > securities
      </span>
    </div>
    <div
      class="staked-bar-container row mt-4"
      data-testid="incoming-payments-stacked-chart"
    >
      <StakedBarChart data={paymentData} />
    </div>
    <div class="row" data-testid="incoming-payments-horizontal-chart">
      <HorizontalBarChart
        data={horizontalBarData}
        formatValue={getFormatByKind($currentKind)}
        on:action={onAction}
        hasPopover
      />
    </div>
  {/if}
</div>

<style lang="scss">
  .box-title {
    color: #7d7d7d;
    font-size: 1.125rem;
    font-style: normal;
    font-weight: 400;
    line-height: 1.75rem;
  }

  .amount-container {
    margin-top: 0.75rem;
    color: #5e5e5e;
    font-size: 1.5rem;
    font-style: normal;
    font-weight: 700;
    line-height: 2rem;
  }

  .investments_securities {
    color: #919191;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 400;
    line-height: 1.25rem;
  }

  .bolder-text {
    font-weight: 600;
  }
</style>
