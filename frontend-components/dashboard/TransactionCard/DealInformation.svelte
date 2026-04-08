<script lang="ts">
  import type {Transaction} from 'Store/InvestorDashboardStore';
  import {kindLabel} from 'Utility/dashboard/transactionCard';
  import DetailBadge from 'Components/dashboard/TransactionCard/DetailBadge.svelte';
  import SummaryDropdown from 'Components/ibex/responses/summary/SummaryDropdown.svelte';

  export let transaction: Transaction;

  const kindTitle = kindLabel[transaction.kind];

  const isNotSigned = ['started', 'questionnaire', 'signature'].includes(
    transaction.state
  );
  const isWarrants = transaction.kind === 'warrants';

  const expiryDate = transaction.expiryDate
    ? new Date(transaction.expiryDate).toLocaleDateString('en-US', {
        timeZone: 'UTC',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : null;

  const showExpiryDate = isWarrants && expiryDate;

  const companyHeadingHref = `/ibex/members/${transaction.id}/${
    isNotSigned ? 'resume' : 'summary'
  }`;

  const isSummaryPath = window.location.pathname.endsWith('/summary');
</script>

<div class="card-content" data-testId="deal-info">
  {#if transaction.logoUrl}
    <div class="image" data-testId="deal-info-company-logo">
      <img
        src={transaction.logoUrl}
        alt="Logo"
        class="logo"
        data-testId="company-logo"
      />
    </div>
  {/if}
  <div class="text">
    <div class="company-title">
      {#if transaction.companyName}
        <h6 class="company-heading" title={transaction.companyName}>
          <a
            class="company-link"
            href={companyHeadingHref}
            data-testId="deal-info-company-link"
          >
            {transaction.companyName}
          </a>
        </h6>
      {/if}

      <!-- We already display this component on the summary page  -->
      {#if !isSummaryPath}
        <SummaryDropdown
          options={transaction.dropdownOptions}
          investorId={transaction.investorId}
        />
      {/if}
    </div>
    <div class="kind">
      {#if kindTitle}
        <div class="deal-name" data-testId="deal-info-kind-title">
          {kindTitle}
        </div>
      {/if}
      {#if kindTitle && showExpiryDate}
        <span class="deal-name delimiter">-</span>
      {/if}
      {#if showExpiryDate}
        <span class="deal-name expiration-date">Expires {expiryDate}</span>
      {/if}
    </div>
    <DetailBadge {transaction} />
  </div>
</div>

<style lang="postcss">
  .card-content {
    display: flex;
    align-items: center;

    @media (max-width: 768px) {
      gap: 1rem;
    }
  }

  .image {
    margin: 0.5rem;
    width: 3.5rem;
  }

  .text {
    display: flex;
    flex-direction: column;
    width: 15.5rem;

    @media (max-width: 768px) {
      width: 100%;
    }
  }

  .company-heading {
    margin: 0;

    font-style: normal;
    font-weight: bold;
    font-size: 1.25rem;
    line-height: 1.6875rem;

    width: 100%;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;

    & .company-link {
      color: #2e2e2d;
    }
  }

  .company-title {
    display: flex;
    align-items: center;
    gap: 0.5rem;

    & span {
      text-align: right;
    }
  }

  .kind {
    display: flex;
  }

  .deal-name {
    color: #8c8b89;

    font-style: normal;
    font-weight: 600;
    font-size: 14px;
    line-height: 19px;
  }

  .expiration-date {
    color: #de5a55;
  }

  .delimiter {
    margin: 0 0.3rem;
  }

  .logo {
    width: 48px;
  }
</style>
