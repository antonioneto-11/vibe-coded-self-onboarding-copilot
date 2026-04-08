<script lang="ts" context="module">
  export type TransactionTotal = {
    sign?: string;
    value?: number;
    currency?: string;
    valueParsed?: string;
  };
</script>

<script lang="ts">
  import SummaryStatsCard from 'Ui/dashboard/SummaryStatsCard.svelte';
  import CurrencyCard from 'Components/dashboard/SummaryStats/CurrencyCard.svelte';
  import MobileCard from 'Ui/dashboard/MobileCard.svelte';
  export let totalInvestments: TransactionTotal[] = [];
  export let companiesCount: number;
  export let amountOfTransactions: number;
</script>

<div class="container mx-0 px-0">
  <div class="total-transacted">
    <SummaryStatsCard
      {amountOfTransactions}
      title="Total amount invested"
      currencyAmount={totalInvestments.length}
      ><CurrencyCard {totalInvestments} />
    </SummaryStatsCard>
  </div>
  <div class="companies">
    <SummaryStatsCard title="Companies" amountOfTransactions={companiesCount}
      >{companiesCount}</SummaryStatsCard
    >
  </div>
  <div class="transactions">
    <SummaryStatsCard title="Investments" {amountOfTransactions}
      >{amountOfTransactions}</SummaryStatsCard
    >
  </div>
  <div class="mobile">
    <MobileCard {companiesCount} transactionsCount={amountOfTransactions} />
  </div>
</div>

<style>
  .container {
    display: grid;
    grid-template-columns: 3fr 2fr 2fr;
    grid-auto-rows: minmax(72px, auto);
    align-items: start;
    justify-content: flex-start;
    margin: 15px;
  }
  .total-transacted {
    margin-right: 15px;
  }
  .companies {
    margin-right: 15px;
  }
  .mobile {
    display: none;
  }
  @media (max-width: 768px) {
    .mobile {
      display: block;
    }
    .companies {
      display: none;
    }
    .transactions {
      display: none;
    }
    .container {
      display: grid;
      grid-template-columns: 3fr 2fr;
      grid-auto-rows: minmax(72px, auto);
      align-items: start;
      justify-content: flex-start;
      margin: 15px;
    }
  }
</style>
