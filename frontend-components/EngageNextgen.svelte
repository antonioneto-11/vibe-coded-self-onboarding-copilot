<script lang="ts">
  import {onMount} from 'svelte';
  import Header from './Engage/Header.svelte';
  import TabBar from './Engage/TabBar.svelte';
  import {currentCompany, currentUser} from 'Store/engage/issuer/CompanyStore';
  import {
    faqsData,
    entitiesStore,
    upcomingWebinarsStore,
    liveWebinarsStore,
    investmentsInProgressStore,
  } from 'Store/engageStore';
  import type {
    Company,
    TabProps,
    HeaderProps,
    Purchase,
    CompanyDocument,
    PortalParams,
    TabItem,
    InvestmentSummary,
    InvestmentInProgress,
  } from 'Store/engageStore';
  import {activeDealStore} from 'Store/engage/issuer/CompanyDealsStore';
  import SetPassword from './session/SetPassword.svelte';
  import WebinarBanner from 'Components/Engage/webinars/WebinarBanner.svelte';

  export let portalParams: PortalParams;
  export let intercomWebWidgetEnabled: boolean;

  faqsData.set(portalParams.faqs);
  upcomingWebinarsStore.set(portalParams.upcomingWebinars);
  liveWebinarsStore.set(portalParams.liveWebinars);
  investmentsInProgressStore.set(portalParams.investmentsInProgress || []);

  const logo: string = portalParams.logo || '';
  const banner: string = portalParams.banner || '';
  const company: Company = portalParams.currentCompany;
  const purchases: Array<Purchase> = portalParams.purchases || [];
  const investmentSummary: InvestmentSummary | null =
    portalParams.investmentSummary;
  const documents: Array<CompanyDocument> = portalParams.documents || [];
  const tabItems: Array<TabItem> = portalParams.tabs || [];
  const activeDealAccess: boolean = portalParams.activeDeal;
  const activeDealUrl: string = portalParams.activeDealUrl || '';
  const newUser: boolean = portalParams.newUser;
  const investmentsInProgress: Array<InvestmentInProgress> =
    portalParams.investmentsInProgress || [];

  currentCompany.set(portalParams.currentCompany);
  currentUser.set(portalParams.currentUser);

  const headerProps: HeaderProps = {
    logo,
    banner,
    companyName: $currentCompany.name || '',
    companyDescription: company.description || '',
  };

  const tabProps: TabProps = {
    companyUrl: company.companyUrl || '',
    currentCompany: $currentCompany.name || '',
    companyPublicInfo: company.publicInfo,
    logo,
    purchases,
    investmentSummary,
    investmentsInProgress,
    documents,
    tabItems,
    dividendsTreasuryEnabled: portalParams.dividendsTreasuryEnabled,
  };

  const showIntercomWidget = () => {
    if (window.Intercom && intercomWebWidgetEnabled) {
      window.Intercom('shutdown');

      setTimeout(() => {
        const newSettings = {
          ...window.intercomSettings,
          hide_default_launcher: false,
        };
        window.Intercom('boot', newSettings);
      }, 100);
    }
  };

  onMount(() => {
    entitiesStore.setEntities(
      portalParams.entities.map(value => ({
        ...value.entity,
        richHtmlValue: value.rich_html_body,
      }))
    );
    activeDealStore.set({
      isVisible: activeDealAccess,
      dealUrl: activeDealUrl,
    });

    showIntercomWidget();
  });
</script>

<div class="main-nextgen container" data-testid="main">
  {#if newUser}
    <SetPassword />
  {/if}
  <div class="row"><Header {...headerProps} /></div>
  <div class="row"><TabBar {...tabProps} /></div>
  <WebinarBanner />
</div>
