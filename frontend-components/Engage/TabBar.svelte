<script lang="ts">
  import type {
    CompanyDocument,
    NewsFeedProps,
    Purchase,
    PublicInfo,
    PurchasesProps,
    TabItem,
    InvestmentSummary,
    InvestmentInProgress,
  } from 'Store/engageStore';
  import NewsFeed from 'Components/Engage/NewsFeed.svelte';
  import Tabs from 'Components/Common/Tabs/TabNav.svelte';
  import Purchases from 'Components/Engage/Purchases/Purchases.svelte';
  import Documents from 'Components/Engage/Documents.svelte';
  import Dividends from 'Components/Engage/Dividends.svelte';
  import ShareholderActions from 'Components/Engage/ShareholderActions/ShareholderActions.svelte';
  import Faqs from 'Components/Engage/Faqs.svelte';
  import {currentCompany as company} from 'Store/engage/issuer/CompanyStore';
  import TransferAgentPurchases from 'Components/TaAutomations/Engage/Purchases.svelte';
  import {activeDealStore} from 'Store/engage/issuer/CompanyDealsStore';
  import {getVisibleInvestLink} from 'Utility/companies/engage/portalUtilities';
  import {profilesWithPurchasesStore} from 'Store/taAutomations/purchases';

  export let logo: string = '';
  export let currentCompany: string = '';
  export let companyUrl: string = '';
  export let purchases: Array<Purchase>;
  export let investmentSummary: InvestmentSummary | null = null;
  export let investmentsInProgress: Array<InvestmentInProgress> = [];
  export let companyPublicInfo: PublicInfo;
  export let documents: Array<CompanyDocument>;
  export let tabItems: Array<TabItem>;
  export let dividendsTreasuryEnabled: boolean = false;

  const transformTabLabel = (label: string) => {
    return label?.toLowerCase()?.replace(/[\s_]+/g, '-') ?? '';
  };

  const urlParams = new URLSearchParams(window.location.search);
  const isTab = transformTabLabel(urlParams.get('tab'));

  const getVisibleTabs = (): Array<TabItem> => {
    const hasPurchasesTab = tabItems.some(tab => tab.value === 'purchases');
    const hasInvestmentsInProgress = investmentsInProgress.length > 0;

    if (!hasPurchasesTab && hasInvestmentsInProgress) {
      const newsfeedIndex = tabItems.findIndex(tab => tab.value === 'newsfeed');
      const insertIndex = newsfeedIndex >= 0 ? newsfeedIndex + 1 : 0;
      const newTabs = [...tabItems];
      newTabs.splice(insertIndex, 0, {
        label: 'Investments',
        value: 'purchases',
      });
      return newTabs;
    }

    return tabItems;
  };

  const visibleTabs = getVisibleTabs();

  const selectTab = (): string => {
    if (isTab === 'purchases') return 'purchases';
    const tab = visibleTabs.find(
      element => transformTabLabel(element.label) === isTab
    );
    if (tab) return tab.value;

    return visibleTabs[0]?.value;
  };

  const newsFeedProps: NewsFeedProps = {
    currentCompany,
    logo,
    companyUrl,
    companyPublicInfo,
  };
  const purchasesProps: PurchasesProps = {
    currentCompany,
    purchases,
    investmentSummary,
    investmentsInProgress,
  };

  let selectedTab = selectTab();

  $: investLink = getVisibleInvestLink($activeDealStore, $company);
  $: isVisible = $activeDealStore.isVisible;
  $: investButtonLabel =
    $profilesWithPurchasesStore.length > 0 ? 'Invest More' : 'Invest Now';
</script>

<div class="container">
  <div class="tabbar-container" data-testid="tabbar-container">
    <Tabs bind:activeTabValue={selectedTab} items={visibleTabs}>
      <div slot="trailing">
        {#if isVisible && investLink}
          <a
            href={investLink}
            target="_blank"
            data-testid="new-invest-button"
            class="btn btn-primary"
            style="border-radius: 9999px; font-size: 0.875rem;"
          >
            {investButtonLabel}
          </a>
        {/if}
      </div>
    </Tabs>
  </div>

  <code class="language-text" />

  {#if 'newsfeed' === selectedTab}
    <NewsFeed {...newsFeedProps} />
  {/if}

  {#if 'purchases' === selectedTab}
    {#if $company.taPurchasesEnabled}
      <TransferAgentPurchases
        {documents}
        investmentSummary={purchasesProps.investmentSummary}
        investmentsInProgress={purchasesProps.investmentsInProgress}
      />
    {:else}
      <Purchases {...purchasesProps} />
      <Documents {documents} isStatements={true} />
    {/if}
  {/if}

  {#if 'documents' === selectedTab}
    <Documents {documents} />
  {/if}

  {#if 'shareholder_actions' === selectedTab}
    <ShareholderActions />
  {/if}

  {#if 'faqs' === selectedTab}
    <Faqs />
  {/if}

  {#if 'dividends' === selectedTab}
    <Dividends {dividendsTreasuryEnabled} />
  {/if}
</div>

<style>
  .tabbar-container {
    border-top: 1px solid #f0f0f0;
    max-width: 58.75rem;
    width: auto;
    height: auto;
    margin: auto;
    position: relative;
  }
</style>
