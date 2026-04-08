<script lang="ts">
  import type {Summary} from 'Types/SummaryPage/summary';
  import type {Investor} from 'Types/SummaryPage/investor';
  import type {Transaction} from 'Types/SummaryPage/transaction';
  import type {Transaction as Purchase} from 'Store/InvestorDashboardStore';
  import TransactionCard from './dashboard/TransactionCard.svelte';
  import type {Document} from 'Types/SummaryPage/document';
  import PurchaseSummary from './ibex/responses/summary/PurchaseSummary.svelte';
  import TransactionsTable from './ibex/responses/summary/TransactionsTable.svelte';
  import DocumentsTable from './ibex/responses/summary/DocumentsTable.svelte';
  import HomeIcon from './Common/icons/HomeIcon.svelte';
  import {inIframe} from 'Store/iframeStore';
  import SummaryDropdown from 'Components/ibex/responses/summary/SummaryDropdown.svelte';
  import ReferralWidget from 'Components/ReferralWidget.svelte';

  export let summary: Summary;
  export let investor: Investor;
  export let purchase: Purchase;
  export let transactions: Array<Transaction> = [];
  export let documents: Array<Document> = [];
  export let miniDeal: boolean;

  const iconColor = summary.companyPrimaryColor
    ? `${summary.companyPrimaryColor}`
    : '#2e9990';
</script>

<div class="container my-3" data-testid="summary-page-component">
  <div class="row mb-4">
    <div class="col-sm-12">
      <div class="d-flex align-items-center">
        <h3 class="title mr-auto">Purchase Progress</h3>
        {#if !$inIframe}
          <a href="/dashboard">
            <button
              class="btn btn-outline-primary icon"
              style="--fill-color: {iconColor}"
              data-testid="dashboard-return-button"
            >
              <HomeIcon />
              Dashboard
            </button>
          </a>

          <SummaryDropdown
            options={summary.dropdownOptions}
            investorId={investor.id}
          />
        {/if}
      </div>
      <TransactionCard transaction={purchase} />
    </div>
  </div>
  <div class="row">
    <div class="col-md-4">
      <h3 class="title">Summary</h3>
      {#if summary}
        <PurchaseSummary {summary} {investor} {purchase} />
      {/if}
    </div>
    <div class="col-md-8">
      {#if !miniDeal}
        <div>
          <h3 class="title">Transactions</h3>
          <TransactionsTable {investor} {transactions} />
        </div>
      {/if}
      <div>
        <h3 class="title float-left">Documents</h3>
        <DocumentsTable
          {documents}
          requiresDocuments={purchase.state === 'document'}
        />
      </div>
      {#if investor.userId && summary.dealId}
        <div>
          <ReferralWidget
            userId={investor.userId}
            dealId={summary.dealId}
            companyName={summary.companyName}
          />
        </div>
      {/if}
    </div>
  </div>
</div>

<style lang="scss">
  .container {
    padding-bottom: 1rem;
  }
  :global(.container) {
    font-family: Inter;
  }
  .title {
    display: inline-block;
    font-weight: normal;
    size: 24px;
  }

  button {
    font-size: 12px;
    font-weight: 600;
    line-height: 16px;
    float: right;
  }

  .icon :global(svg) {
    fill: var(--fill-color);
  }

  .icon:hover :global(svg) {
    fill: white;
  }

  @media (max-width: 768px) {
    .row {
      flex-direction: column;
    }
  }
</style>
