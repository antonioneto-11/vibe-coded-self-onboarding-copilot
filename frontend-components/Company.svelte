<script lang="ts">
  import {onMount} from 'svelte';
  import type {CompanyParams} from 'Store/companiesStore';
  import type {
    SideBarItem,
    OrganizationSideBarParams,
  } from 'Store/organizationDashboardStore';
  import {
    homeResources,
    currentUserId,
    companyEntity,
    currentCompany,
    companyFlags,
    currentCompanyBillingAddress,
    currentOnboardingStep,
    progressIndicators,
    ROOT_TABS,
  } from 'Store/companiesStore';
  import type {Company} from 'Utility/companies/entity';
  import {currentUser as currentUserTrack} from 'Store/engage/issuer/CompanyStore';
  import SideBar from './Common/SideBar/SideBar.svelte';
  import CompanyMenu from './Company/CompanyMenu.svelte';
  import {communityTab} from 'Utility/community/communityTab';
  import {reservationsTab} from 'Utility/companies/reservations/reservationUtility';

  type MenuPaths = {
    portals: string;
    documents: string;
    faqs: string;
    contacts: string;
    settings: string;
    updates: string;
  };

  export let companyParams: CompanyParams;
  export let currentUser: number;
  export let entity: Company;
  export let menuPaths: MenuPaths;

  const organizationSideBarParams: OrganizationSideBarParams = {
    name: companyParams.currentCompany.name,
    logo: companyParams.logo,
    type: 'Company',
  };

  const items: SideBarItem[] = [
    {
      label: 'Contacts',
      value: 'members',
      icon: 'Members',
      href: menuPaths?.contacts,
    },
    {
      label: 'Communications',
      subItems: [
        {
          label: companyParams.flags.enableEmailEditor
            ? 'Updates'
            : 'News Releases',
          value: 'newsfeed',
          href: menuPaths?.updates,
        },
        {label: 'Documents', value: 'documents', href: menuPaths?.documents},
        {label: 'FAQs', value: 'faqs', href: menuPaths?.faqs},
      ],
      icon: 'Speaker',
    },
    {
      label: 'Deals',
      value: 'portals',
      icon: 'ChartLine',
      href: menuPaths?.portals,
    },
    ...(companyParams.flags.enableTtw ? [reservationsTab] : []),
    ...(companyParams.flags.engageCommunityTableEnabled ? [communityTab] : []),
    {
      label: 'Settings',
      value: 'settings',
      icon: 'Gear',
      href: menuPaths?.settings,
    },
  ];

  currentUserId.set(currentUser);
  companyEntity.set(entity);
  currentCompany.set(companyParams.currentCompany);
  currentUserTrack.set({id: $currentUserId});
  companyFlags.set(companyParams.flags);

  currentCompanyBillingAddress.set($companyEntity.addresses_attributes);

  const urlParams = new URLSearchParams(window.location.search);
  const isTab = urlParams.get('tab') ? urlParams.get('tab') : items[0]['value'];
  let selectedTab = '';

  // search within the nesting of the options if there is a selected tab, if so we assign it in selectedTab
  items.forEach(item => {
    // First menu level
    if (item.label === isTab) {
      selectedTab = item.value;
    }
    if (item.subItems) {
      // Second level of the menu
      item.subItems.forEach(subItem => {
        if (subItem.label === isTab) {
          selectedTab = subItem.value;
        }
      });
    }
  });

  $: currentTab = selectedTab || items[0].value;

  $: {
    if (
      ROOT_TABS.includes($currentOnboardingStep.tab) &&
      $currentOnboardingStep.calledFromWidget
    ) {
      // Reset flag that tells if it was called from either widget or activity panel
      $currentOnboardingStep.calledFromWidget = false;
      // Set current tab which is binded with sidebar
      currentTab = $currentOnboardingStep.tab;
    }
  }

  onMount(async () => {
    await homeResources.getResources();
    await progressIndicators.getProgress();
  });
</script>

<div class="company-portal-container" data-testid="company-portal-container">
  <SideBar {items} {organizationSideBarParams} bind:currentTab>
    <CompanyMenu {currentTab} />
  </SideBar>
</div>

<style lang="postcss">
  .company-portal-container {
    margin-top: -1rem;

    & :global(.content-tab-header) {
      & :global(.title) {
        color: #101828;
        font-size: 1.875rem;
        font-weight: 500;
        line-height: 2.375rem;
      }

      & :global(.subtitle) {
        color: #667085;
        font-weight: 400;
        font-size: 1rem;
        line-height: 1.5rem;
        margin-bottom: 0;
      }
    }
  }
</style>
