<script lang="ts">
  import SideBar from './Common/SideBar/SideBar.svelte';
  import type {
    SideBarItem,
    OrganizationSideBarParams,
  } from 'Store/organizationDashboardStore';
  import type {AnalyticsObjects, EnterpriseParams} from 'Store/enterpriseStore';
  import {
    currentEnterpriseId,
    userPermission,
    analyticsObject,
    quicksightEmbedUrl,
    currentTabStore,
    analyticsStore,
    membersCountStore,
  } from 'Store/enterpriseStore';
  import EnterpriseMenu from './Enterprise/EnterpriseMenu.svelte';
  import {communityTab} from 'Utility/community/communityTab';
  import {onMount} from 'svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  export let enterpriseParams: EnterpriseParams;

  newStyleStore.set(enterpriseParams.isUnifiedIssuerNavFlagEnabled);

  onMount(async () => {
    membersCountStore.set(enterpriseParams.membersCount);
    await updateAnalytics(null);
    currentTab = items[0].value;
  });

  const updateAnalytics = async (tab: string | null) => {
    const data = await analyticsStore.getAnalytics(tab);
    analyticsObject.set(data.dashboard_embed_url_object);
  };

  let currentTab: string = '';

  const organizationSideBarParams: OrganizationSideBarParams = {
    name: enterpriseParams.name,
    logo: enterpriseParams.logo,
    type: 'Enterprise',
  };

  quicksightEmbedUrl.set(enterpriseParams.analytics.quicksightEmbedUrl);
  currentEnterpriseId.set(enterpriseParams.id);
  userPermission.set(enterpriseParams.permission);

  $: currentTabStore.set(currentTab);

  const subItems = (items: AnalyticsObjects) => {
    const result: SideBarItem[] = [];
    if (items) {
      for (const [key, value] of Object.entries(items)) {
        result.push({
          label: value.title,
          value: key,
          icon: 'PieChart',
        });
      }
    }
    return result;
  };

  let items: SideBarItem[];

  $: {
    items = [
      {
        label: 'Deals',
        value: 'deals',
        icon: 'ChartLine',
        href: enterpriseParams.menuPaths.deals,
      },
      ...(enterpriseParams.analytics.isEnabled
        ? [
            {
              label: 'Analytics',
              icon: 'PieChart',
              subItems: [...subItems($analyticsObject)],
            },
          ]
        : []),
      ...(enterpriseParams.engageCommunityTableEnabled ? [communityTab] : []),
      ...(enterpriseParams.permission.isEnterpriseAdmin
        ? [
            {
              label: 'Settings',
              value: 'settings',
              icon: 'Gear',
              href: enterpriseParams.menuPaths.settings,
            },
          ]
        : []),
    ];
  }

  $: if (currentTab) updateAnalytics(currentTab);
</script>

<div data-testid="enterprise-dashboard" class="enterprise-dashboard-container">
  <SideBar {items} {organizationSideBarParams} bind:currentTab>
    <EnterpriseMenu {currentTab} />
  </SideBar>
</div>

<style lang="postcss">
  .enterprise-dashboard-container {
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
        padding-bottom: 1.25rem;
      }
    }
  }
</style>
