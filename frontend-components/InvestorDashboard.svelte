<script lang="ts">
  import TransactionCard from './dashboard/TransactionCard.svelte';
  import type {Transaction} from 'Store/InvestorDashboardStore';
  import CompanyCard from './dashboard/CompanyCard.svelte';
  import type {Company} from './dashboard/CompanyCard.svelte';
  import type {Target} from 'Store/NotificationStore';
  import NotificationCard from 'Components/notifications/NotificationCard.svelte';
  import type {Notification} from 'Store/NotificationStore';
  import type {Enterprise} from 'Store/enterpriseTabStore';
  import {companiesIds} from 'Store/companiesStore';
  import Header from './ui/Header.svelte';
  import type {TransactionTotal} from './dashboard/SummaryStats.svelte';
  import SummaryStats from './dashboard/SummaryStats.svelte';

  import {investorTransactionsStore} from 'Store/InvestorDashboardStore';
  import {investorTargetStore} from 'Store/NotificationStore';
  import {investorNotificationStore} from 'Store/NotificationStore';

  import TabList from 'Components/dashboard/Tab/TabList.svelte';
  import AmountFromAllCompanies from 'Ui/dashboard/AmountFromAllCompanies.svelte';
  export let transactions: Transaction[] = [];
  export let companies: Company[] = [];
  export let investments: TransactionTotal[] = [];
  export let companiesCount = companies.length;
  export let amount: number;
  export let shareholdersCompaniesCount: number;
  export let acceptedEnterprises: number;
  export let enterprises: Enterprise[] = [];
  export let target: Target = null;
  export let notifications: Notification[] = [];
  let investorTransactions = [];

  investorTransactionsStore.subscribe(
    transactions => (investorTransactions = transactions)
  );
  investorTransactionsStore.set(transactions);
  investorTargetStore.set(target);
  investorNotificationStore.set(notifications);
</script>

<div class="container">
  <!-- Transaction Section -->
  <div class="row">
    <div class="col">
      <div data-testid="transaction-header">
        {#if transactions.length}
          <Header heading="Investments in Progress" />
        {/if}
      </div>
      <!-- Displaying Transaction -->
      {#each investorTransactions as transaction}
        <div class="transactions-list-item">
          <TransactionCard {transaction} />
        </div>
      {/each}
    </div>
  </div>

  <!-- [Company | Notification] section -->
  <div class="row mx-0">
    <div class="col-lg-8 col-md-auto px-0 pt-4">
      <Header heading={'My Companies'} />
      <div class="dashboard-companies">
        {#if acceptedEnterprises >= 0}
          <TabList {companiesCount} {enterprises} />
        {/if}
        <div class="row mx-1">
          <!-- Company section -->
          <div class="col" data-testid="dashboard-company-cards">
            <SummaryStats
              totalInvestments={investments}
              {companiesCount}
              amountOfTransactions={amount}
            />
            <!-- Displaying companies -->
            {#if amount || shareholdersCompaniesCount}
              <AmountFromAllCompanies {companiesCount} />
              {#if $companiesIds.length > 0}
                {#each companies as company}
                  {#if $companiesIds.includes(company.id)}
                    <CompanyCard {company} />
                  {/if}
                {/each}
              {:else}
                {#each companies as company}
                  <CompanyCard {company} />
                {/each}
              {/if}
            {/if}
          </div>
        </div>
      </div>
    </div>

    <div class="col pr-0 pt-4">
      <!-- Notification Section -->
      <Header heading={'Notifications'} target={$investorTargetStore} />
      <div
        class="dashboard-notifications"
        class:dn-empty={!(
          $investorTargetStore && $investorTargetStore.hasUnopened
        )}
      >
        <!-- Displaying Notification -->
        {#if $investorTargetStore && $investorTargetStore.hasUnopened}
          {#each $investorNotificationStore as notification}
            <NotificationCard {notification} />
          {/each}
        {:else}
          <div class="row" />
        {/if}
      </div>
    </div>
  </div>
</div>

<style>
  :global(.container) {
    font-family: Inter;
  }
  .transactions-list-item + .transactions-list-item {
    margin-top: 1rem;
  }
  .dashboard-notifications {
    background: #ffffff;
    border-radius: 0.65rem;
    width: 22.1rem;
    padding-top: 0.875rem;
  }
  .dn-empty {
    height: 8.25em;
  }
  .dashboard-companies {
    background: #ffffff;
    border-radius: 0.65rem;
    background-size: auto;
  }
</style>
