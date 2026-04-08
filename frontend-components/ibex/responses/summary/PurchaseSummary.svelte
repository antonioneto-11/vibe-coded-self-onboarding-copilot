<script lang="ts">
  import {inIframe} from 'Store/iframeStore';
  import {investorIncentivePlan} from 'Store/deals/investors/incentivePlanStore';
  import type {Transaction as Purchase} from 'Store/InvestorDashboardStore';

  import type {Summary} from 'Types/SummaryPage/summary';
  import type {Investor} from 'Types/SummaryPage/investor';
  import {dollarMask} from 'Utility/formatters/mask';

  import Label from 'Components/IncentivePlan/Label.svelte';
  import PurchaseBuyMore from 'Components/ibex/responses/summary/PurchaseBuyMore.svelte';

  export let summary: Summary;
  export let investor: Investor;
  export let purchase: Purchase;

  $: disablePortalButton = !summary.isShareholder;

  $: priceDetails = $investorIncentivePlan[summary.investorId];
</script>

<div class="purchase-summary-box pb-0" data-testId="purchase-summary-component">
  <h5 class="text-uppercase font-weight-bold mx-0 mt-0 header">Purchase</h5>
  <ul class="summary-list">
    <li>
      <p class="label">Deal:</p>
      <p class="value">{summary.dealName}</p>
    </li>
    <li>
      <p class="label">Beneficiary:</p>
      <p class="value">{summary.beneficiary}</p>
    </li>
    <li>
      <p class="label">Security Type:</p>
      <p class="value">{summary.securityType}</p>
    </li>
    <li>
      <p class="label">Quantity:</p>
      <p class="value">{summary.quantity}</p>
    </li>
    <li>
      <p class="label">Price Per Unit:</p>

      <p class="value" data-testId="purchase-summary-price">
        {#if priceDetails?.saved_investment_amount > 0}
          <s>
            {dollarMask(priceDetails.full_price.amount)}
          </s>
        {/if}
        {summary.price}
        {summary.currency}
      </p>
    </li>
  </ul>

  <Label dealId={summary.dealId} investorId={summary.investorId} />

  <h5 class="text-uppercase font-weight-bold mx-0 mt-4 header">Payment</h5>
  <ul>
    <li>
      <p class="label">Credited:</p>
      <p class="value">{summary.credited} {summary.currency}</p>
    </li>
    <li>
      <p class="label">Fees:</p>
      <p class="value">{summary.fees} {summary.currency}</p>
    </li>
    <li>
      <p class="label">Total:</p>
      <p class="value">{summary.total} {summary.currency}</p>
    </li>
  </ul>
</div>

<div data-testId="purchase-buy-more-section">
  <PurchaseBuyMore {summary} {investor} {purchase} />
</div>

{#if !$inIframe}
  <div class="purchase-summary-box mt-3" data-testId="">
    <h5 class="mx-0 mt-0 header">Never miss an update</h5>
    <p class="description">
      Head to our investor portal to see company updates, access your
      documentation, and more.
    </p>
    <div class="link">
      <a href="/companies/{summary.companyId}/portal">
        <button
          class="btn btn-outline-primary"
          class:disabled-btn={disablePortalButton}
          data-testId="company-portal-button"
          disabled={disablePortalButton}
        >
          Company Portal
        </button>
      </a>
    </div>
  </div>
{/if}

<style lang="scss">
  .purchase-summary-box {
    background: white;
    border-radius: 0.5rem;
    padding: 1rem;

    .header {
      color: #2e2e2d;
      margin: 1rem;
    }

    .description {
      color: var(--Gray-600, #475467);
      font-size: 0.875rem;
      font-weight: 400;
    }

    .label {
      color: #667085;
      font-weight: 400;
    }

    .value {
      width: 100%;
      text-align: right;
      overflow: hidden;
      font-weight: 500;
      color: #475467;
    }

    ul {
      display: block;
      list-style: none;
      font-size: 0.875rem;
      line-height: 18px;
      padding: 0;
    }

    li {
      display: flex;
      white-space: nowrap;
    }

    button {
      width: 100%;
      padding: 10px 16px;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .disabled-btn {
      color: #bfbfbf;
      border: 1px solid #d9d9d9;
    }

    .summary-list {
      margin-bottom: 0.25rem;
    }
  }
</style>
