<script lang="ts">
  import DealInformation from './TransactionCard/DealInformation.svelte';
  import InvestorActions from './TransactionCard/InvestorActions.svelte';

  import type {Transaction} from 'Store/InvestorDashboardStore';

  export let transaction: Transaction;
  const whitelabelColor = transaction.primaryColor;
  const whitelabelClass = whitelabelColor ? 'whitelabel' : '';
  const whitelabelStyle = whitelabelColor
    ? `--border-color: ${whitelabelColor}`
    : '';
</script>

<div
  class="transaction-card {whitelabelClass}"
  style={whitelabelStyle}
  data-testid="dashboard-transaction-card"
>
  <div class="card-content">
    <DealInformation {transaction} />
  </div>
  <div class="card-actions">
    <InvestorActions {transaction} />
  </div>
</div>

<style>
  :root {
    --transaction-card-padding: 1rem;
  }

  .transaction-card {
    background: #ffffff;
    width: 100%;
    padding: var(--transaction-card-padding);

    display: flex;
    border-radius: 1rem;
    font-size: 14px;
    justify-content: space-between;
    align-items: center;
  }

  .card-actions {
    width: 70%;
    padding-left: 1rem;
    border-left: 1px solid #f0f0f0;
  }

  .whitelabel {
    border-left: 5px solid var(--border-color);
    padding-left: calc(var(--transaction-card-padding) - 5px);
  }

  @media (max-width: 768px) {
    .transaction-card {
      flex-direction: column;
    }

    .card-content {
      width: 100%;
      margin-bottom: 1rem;
    }

    .card-actions {
      width: 100%;
      border-left: 0;
      border-top: 1px solid #f0f0f0;

      padding-left: 0;
      padding-top: 1rem;
    }
  }
</style>
