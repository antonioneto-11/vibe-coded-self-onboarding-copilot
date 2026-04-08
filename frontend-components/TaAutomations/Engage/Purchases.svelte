<script lang="ts">
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import ToastNotification from 'Components/ToastNotification.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import Documents from 'Components/Engage/Documents.svelte';
  import HoldingCard from 'Components/TaAutomations/Engage/HoldingCard.svelte';
  import EmptyPurchases from 'Components/TaAutomations/Engage/Purchases/EmptyPurchases.svelte';
  import InvestorProfilesDropdown from 'Components/TaAutomations/Engage/Purchases/InvestorProfilesDropdown.svelte';
  import TotalStats from 'Components/TaAutomations/Engage/Purchases/TotalStats.svelte';
  import type {
    CompanyDocument,
    InvestmentSummary,
    InvestmentInProgress,
  } from 'Store/engageStore';
  import InvestmentInProgressRow from 'Components/Engage/Purchases/InvestmentInProgressRow.svelte';
  import {
    getHoldingDetails,
    getHoldingTotals,
    getUserProfiles,
    profilesWithPurchasesStore,
  } from 'Store/taAutomations/purchases';
  import {taHoldingsStore} from 'Store/taPurchaseStore';
  import type {Holding, HoldingTotals} from 'Types/TaAutomations/Engage/types';
  import {profileManagementModalOpen} from 'Store/taAutomations/investorProfileManagement';
  import InvestmentTrackerSummaryCard from 'Components/Engage/InvestmentSummary/InvestmentSummaryCard.svelte';

  export let documents: Array<CompanyDocument>;
  export let investmentSummary: InvestmentSummary | null = null;
  export let investmentsInProgress: Array<InvestmentInProgress> = [];

  let profileId: number;
  let holdingTotals: HoldingTotals = {
    total_value: 0,
    quantity: 0,
  };

  let holdings: Array<Holding> = [];

  let holdingsLoading: boolean = true;
  let disableAutoClose: boolean = false;

  const getProfilesWithPurchases = async () => {
    const profiles = await getUserProfiles();
    profilesWithPurchasesStore.set(profiles);
  };

  const reloadHoldings = async (profileId: number) => {
    holdingsLoading = true;
    holdingTotals = await getHoldingTotals(profileId);
    holdings = await getHoldingDetails(profileId);
    taHoldingsStore.setHoldings(holdings);
    holdingsLoading = false;
  };

  const initialLoad = async () => {
    await getProfilesWithPurchases();
    if (profileId) {
      await getHoldingTotals($profilesWithPurchasesStore[0].id);
      await getHoldingDetails($profilesWithPurchasesStore[0].id);
    }
  };

  $: if (profileId) {
    reloadHoldings(profileId);
  }
</script>

<CatalystApp>
  <InvestmentTrackerSummaryCard {investmentSummary} />

  {#if investmentsInProgress.length > 0}
    <div class="main-container">
      <section class="container" data-testid="investments-in-progress">
        <h3 class="section-title">Investments in progress</h3>
        <div class="investments-list">
          {#each investmentsInProgress as investment}
            <InvestmentInProgressRow {investment} />
          {/each}
        </div>
      </section>
    </div>
  {/if}

  <div class="main-container">
    <section
      class="container flex flex-col gap-6"
      data-testid="ta-purchases-container"
    >
      <div data-testid="ta-purchases-summary-section">
        {#await initialLoad()}
          <div class="flex justify-center items-center basis-[35%]">
            <Spinner size="sm" />
          </div>
        {:then}
          {#if $profilesWithPurchasesStore.length > 0}
            <div class="flex gap-4 flex-col md:flex-row">
              <InvestorProfilesDropdown
                bind:profiles={$profilesWithPurchasesStore}
                bind:profileId
              />
              {#if holdingsLoading}
                <Spinner size="sm" />
              {:else}
                <TotalStats {holdingTotals} />
              {/if}
            </div>
            <div class="mt-6 flex flex-col gap-6">
              {#each holdings as holding}
                {#key holding.id}
                  <HoldingCard {holding} {profileId} bind:disableAutoClose />
                {/key}
              {/each}
            </div>
          {:else}
            <EmptyPurchases />
          {/if}
        {/await}
      </div>
    </section>
    <section
      class="container"
      data-testid="ta-transaction-statements-container"
    >
      <Documents
        {documents}
        isStatements
        newLayout
        dataTestId="ta-transaction-statements"
      />
    </section>
    {#if !$profileManagementModalOpen}
      <ToastNotification {disableAutoClose} />
    {/if}
  </div>
</CatalystApp>

<style lang="scss">
  .main-container {
    margin: auto;
    max-width: 58.75rem;
  }

  .container {
    margin: 1.5rem 0;
    padding: 1.5rem;
    background-color: white;
    border-radius: 1rem;
  }

  .section-title {
    font-size: 1.125rem;
    font-weight: 600;
    color: #262626;
    margin-bottom: 1rem;
  }

  .investments-list {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }
</style>
