<script lang="ts">
  import type {Investor} from 'Types/SummaryPage/investor';
  import type {Transaction} from 'Types/SummaryPage/transaction';
  import Table from 'Components/Common/Table/Table.svelte';
  import TransactionRow from './TransactionRow.svelte';

  export let investor: Investor;
  export let transactions: Array<Transaction> = [];
  export let headers = [
    {name: 'date'},
    {name: 'charge'},
    {name: 'method'},
    {name: 'status'},
  ];
  export let footers =
    transactions.length > 0
      ? [{name: ''}, {name: investor.transactedSum}, {name: ''}, {name: ''}]
      : undefined;
</script>

<div data-testid="transactions-table-component">
  <div class="transactions-table">
    <Table {headers} {footers}>
      {#if transactions.length > 0}
        {#each transactions as transaction}
          <tr>
            <TransactionRow {transaction} />
          </tr>
        {/each}
      {:else}
        <td
          colspan="4"
          class="empty-table"
          data-testid="empty-transactions-table"
        >
          No transactions yet. <a
            href="/ibex/members/{investor.subscriptionId}/payment"
            data-testid="empty-transactions-table-link">Pay here</a
          >
        </td>
      {/if}
    </Table>
  </div>

  <div id="transactions-list" class="transactions-list hidden">
    {#if transactions.length > 0}
      {#each transactions as transaction}
        <TransactionRow {transaction} />
      {/each}
    {:else}
      <td colspan="4" class="empty-table">
        No transactions yet. <a
          href="/ibex/members/{investor.subscriptionId}/payment"
          data-testid="empty-transactions-list-link">Pay here</a
        >
      </td>
    {/if}
  </div>
</div>

<style lang="scss">
  tr {
    color: grey;
  }

  a {
    font-weight: bold;
  }

  .empty-table {
    color: grey;
    line-height: 5rem;
    text-align: center;
  }

  .hidden {
    display: none;
  }

  @media (max-width: 768px) {
    .transactions-table {
      display: none;
    }

    .transactions-list {
      display: block;
    }
  }
</style>
