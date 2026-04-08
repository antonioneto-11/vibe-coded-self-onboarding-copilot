<script lang="ts">
  import type {Transaction} from 'Types/SummaryPage/transaction';

  export let transaction: Transaction;

  $: status = (key: string, value: string) => {
    key = key.toLowerCase();
    value = value.toLowerCase();
    if (key === 'status' && value === 'approved') {
      return 'success';
    } else if (
      key === 'status' &&
      (value === 'pending' || value === 'disputed')
    ) {
      return 'warning';
    } else {
      return 'danger';
    }
  };

  $: statusDisplay = (value: string) => {
    value = value.toLowerCase();
    if (value === 'approved') {
      return 'Completed';
    } else if (value === 'pending') {
      return 'In Progress';
    } else if (value === 'reversal' || value === 'refunded') {
      return 'Refunded';
    } else if (value === 'disputed') {
      return 'Disputed';
    } else {
      return 'Failed';
    }
  };
</script>

{#each Object.entries(transaction) as [key, value]}
  <td
    class:status-badge={key.toLowerCase() === 'status'}
    class={status(key, value)}
    class:strikethrough={key.toLowerCase() === 'charge' &&
      status('status', transaction.status) === 'danger'}
    data-testid="transaction-row-data-{key}"
  >
    {key === 'status' ? statusDisplay(value) : value}
  </td>
{/each}

<div class="transaction-block hidden">
  <div>
    <ul>
      <li
        class:strikethrough={status('status', transaction.status) === 'danger'}
        style="font-size: 18px; font-weight: bold; color: #2e2e2d"
        data-testid="transaction-row-data-charge"
      >
        {transaction.charge}
      </li>
      <li>
        {transaction.date}
      </li>
      <li>
        {transaction.method}
      </li>
    </ul>
  </div>
  <div
    class="status-badge {status('status', transaction.status)}"
    style="height: fit-content"
    data-testid="transaction-row-data-status"
  >
    {statusDisplay(transaction.status)}
  </div>
</div>

<style type="text/postcss">
  td {
    border: 0 !important;
  }

  .status-badge {
    display: inline-block;
    margin-top: 10px;
    padding: 3px 10px;
    text-align: center;
    vertical-align: middle;
    font-size: 15px;
    font-weight: bold;
    border-radius: 3px;
  }
  .status-badge.success {
    background-color: #2e999025;
    color: #2e9990;
  }
  .status-badge.warning {
    background-color: #fff3cd;
    color: #7f6417;
  }
  .status-badge.danger {
    background-color: #f9d7da;
    color: #602228;
  }

  .strikethrough {
    text-decoration: line-through;
  }

  .transaction-block {
    background: white;
    border-radius: 0.5rem;
    padding: 15px;
    margin: 10px 0;
    overflow: auto;
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    line-height: 20px;
    color: #8c8b89;
  }

  .transaction-block ul {
    display: block;
    list-style: none;
    font-size: 14px;
    line-height: 18px;
    padding-left: 0;
  }

  .transaction-block li {
    display: flex;
    white-space: nowrap;
  }

  .hidden {
    display: none;
  }

  @media (max-width: 768px) {
    td {
      display: none;
    }

    td + .status-badge {
      display: none;
    }

    .transaction-block {
      display: flex;
      justify-content: space-between;
    }
  }
</style>
