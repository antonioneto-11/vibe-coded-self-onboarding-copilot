<script lang="ts">
  import {onMount} from 'svelte';
  import Tabs from 'Components/Common/Tabs/TabNav.svelte';
  import {companyEntity, currentOnboardingStep} from 'Store/companiesStore';
  import type {TabItem} from 'Store/companiesStore';
  import {companyFlags} from 'Store/companiesStore';
  import TabsVisibility from 'Components/Company/Settings/Tabs/Visibility.svelte';
  import Team from 'Components/Company/Settings/Team/Team.svelte';
  import Details from 'Components/Company/Settings/Details/Details.svelte';
  import Billing from 'Components/Company/Settings/Billing/Billing.svelte';
  import Customization from 'Components/Company/Settings/Customization/Customization.svelte';
  import DomainConfiguration from 'Components/Company/Settings/CompanyDomains/DomainConfiguration.svelte';
  import EmailDomains from 'Components/Company/Settings/EmailDomains/EmailDomains.svelte';
  import Gtm from 'Components/Company/Settings/GTM/Gtm.svelte';
  import AdAccount from 'Components/Company/Settings/AdAccount/AdAccount.svelte';
  import SocialList from 'Components/Company/Settings/SocialIntegration/SocialList.svelte';
  import Valuations from 'Components/Company/Settings/Valuations/Valuations.svelte';
  import ExternalEmailAccounts from 'Components/Company/Settings/ExternalEmailAccounts/ExternalEmailAccounts.svelte';
  import {gtmTab} from 'Utility/companies/reservations/reservationUtility';
  import {newStyleStore} from 'Store/newStyleStore';

  const adAccountTab = {label: 'Advertising account', value: 'ad_account'};
  const socialIntegrationTab = {
    label: 'Social integration',
    value: 'social_integration',
  };
  const valuationsTab = {
    label: 'Valuations',
    value: 'valuations',
  };
  const externalEmailAccountsTab = {
    label: 'External email',
    value: 'external_email_accounts',
  };
  const tabItems: Array<TabItem> = [
    {label: 'Company details', value: 'company_details'},
    {label: 'Billing', value: 'billing'},
    {label: 'Team', value: 'associates'},
    {label: 'Tab visibility', value: 'tabsvisibility'},
    {label: 'Customization', value: 'customization'},
    {label: 'Domain configuration', value: 'domain_configuration'},
    {label: 'Email domains', value: 'email_domains'},
    ...($companyFlags.externalEmailSync ? [externalEmailAccountsTab] : []),
    ...($companyFlags.enableTtw ? [gtmTab] : []),
    ...($companyFlags.adAccount ? [adAccountTab] : []),
    ...($companyFlags.socialIntegration ? [socialIntegrationTab] : []),
    ...($companyFlags.investmentTracker ? [valuationsTab] : []),
  ];

  const urlParams = new URLSearchParams(window.location.search);
  const urlParamsTab = urlParams.get('subtab');

  const initialTab = urlParamsTab || tabItems[0].value;
  const selectedTab = $currentOnboardingStep.tab || initialTab;

  $: $currentOnboardingStep.tab = selectedTab;

  onMount(() => {
    $currentOnboardingStep.tab = initialTab;
  });

  const tabComponents = {
    company_details: Details,
    billing: Billing,
    associates: Team,
    tabsvisibility: TabsVisibility,
    customization: Customization,
    domain_configuration: DomainConfiguration,
    email_domains: EmailDomains,
    external_email_accounts: ExternalEmailAccounts,
    gtm: Gtm,
    ad_account: AdAccount,
    social_integration: SocialList,
    valuations: Valuations,
  };
</script>

<div class:new-style={$newStyleStore}>
  <Tabs
    bind:activeTabValue={$currentOnboardingStep.tab}
    items={tabItems}
    fullWidth={true}
  />
  <div class="company-settings-content">
    <div
      class:content={$newStyleStore}
      class:team-content={tabComponents[$currentOnboardingStep.tab] === Team}
      class:details-content={tabComponents[$currentOnboardingStep.tab] ===
        Details}
    >
      {#if tabComponents[$currentOnboardingStep.tab]}
        <svelte:component
          this={tabComponents[$currentOnboardingStep.tab]}
          company={$companyEntity}
        />
      {/if}
    </div>
  </div>
</div>

<style lang="postcss">
  .content {
    border-radius: 1rem;
    border: 1px solid var(--Gray-200, #eaecf0);
    padding: 1.5rem;
  }

  .team-content {
    height: 100%;
  }

  .details-content {
    border: 0;
    padding: 0;
  }

  ::-webkit-scrollbar {
    -webkit-appearance: none;
    width: 0.75rem;
    height: 0.75rem;
  }
  ::-webkit-scrollbar-thumb {
    border-radius: 999px;
    background-color: #3f435024;
    border: 2px solid #ffffff;
  }

  .new-style {
    display: flex;
    height: inherit;
  }

  .company-settings-content {
    overflow-y: auto;
    width: 100%;

    & :global(.header-buttons) {
      display: flex;

      & :global(.btn:first-child) {
        margin-right: 0.315rem;
      }
    }

    & :global(.single-row) {
      align-items: center !important;
    }
  }
</style>
