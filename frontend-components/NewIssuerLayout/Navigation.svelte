<script lang="ts">
  import {getContext, onDestroy, onMount} from 'svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {
    Navigation,
    type PrimaryNavOption,
    type SecondaryNavOption,
  } from 'Catalyst/components/Navigation';
  import UserContextMenu from './ContextSwitcher/Menu.svelte';
  import AddActionMenu from './AddAction/Menu.svelte';
  import SecondaryNavHeader from './SecondaryNav/Header.svelte';
  import {shortContextsList} from 'Store/userContextsStore';
  import {selectedContext} from 'Store/selectedContextStore';
  import {originURL} from 'Utility/fetchAuth';
  import {navLinksStore} from 'Store/navLinksStore';
  import {
    initializeUserContexts,
    loadFullContextsInBackground,
  } from 'Utility/newIssuerNavigation/userContextManager';
  import {
    findPrimaryNavOption,
    findSecondaryNavOption,
    getCampaignOrDealFromPathname,
    getDealPrimaryNavLabel,
    getDealSecondaryNavLabel,
  } from 'Utility/newIssuerNavigation/navigationLinks';
  import {newStyleStore as unifiedNavFlagStore} from 'Store/newStyleStore';
  import {dispatchWindowEvent} from 'Utility/windowEventDispatcher';
  import {
    COMPONENT_LOADED_EVENT,
    NAVIGATION_COMPONENT,
  } from 'Utility/navLayoutConstants';
  import {
    CampaignPaths,
    onboardingPathsMap,
    TtwSources,
  } from 'Utility/ttw/campaignUtility';
  import {settingsStore} from 'Store/ttw/settingSteps';
  import {
    isPrimaryNavCollapsedStore,
    selectedPrimaryNavLabelStore,
    selectedSideNavOptionStore,
    ViewHistoryType,
  } from 'Components/Common/SideNavigationMenu/navigationMenu/navigationMenuStore';
  import {selectSubStep} from 'Store/launchChecklistStore';
  import {currentCampaign} from 'Store/ttw/campaignStore';
  import type {AppContext} from 'Store/sveltekit/store';
  import {postViewHistoryItems} from 'Utility/fetchViewHistoryItems';
  import {getCurrentUserId} from 'Utility/document';
  import {get} from 'svelte/store';
  import {viewHistoryItems} from 'Store/viewHistoryItemsStore';

  const context: AppContext = getContext('sveltekit');

  const SVELTEKIT_PATH = '/v2';
  const DEALS_SVELTEKIT_PATH = '/v2/deals';
  const COMPANIES_SVELTEKIT_PATH = '/v2/companies';
  const TTW_SVELTEKIT_PATH = '/v2/ttw';
  const ENGAGE_PATHS = ['campaigns', 'reservations'];

  export let isPrimaryNavCollapsed = false;
  export let selectedPrimaryNavLabel = 'Home';
  export let selectedSecondaryNavLabel = '';
  export let pathname: string = undefined;

  let selectedPrimaryNavOption: PrimaryNavOption;
  let selectedSecondaryNavOption: SecondaryNavOption;
  let isTtwContext: boolean = false;
  let isSvelteKitContext: boolean = false;

  onMount(async () => {
    isPrimaryNavCollapsedStore.set(isPrimaryNavCollapsed);
    await fetchNavLinks();
    isSvelteKitContext = window.location.pathname.includes(SVELTEKIT_PATH);

    // Load full user contexts in the background - this is a heavy request
    // It will run when the browser is idle and won't block the initial page load
    loadFullContextsInBackground();

    dispatchWindowEvent(COMPONENT_LOADED_EVENT, NAVIGATION_COMPONENT);
  });

  let unsubscribeNavLinks: () => void;

  onDestroy(() => {
    unsubscribeNavLinks?.();
  });

  const fetchNavLinks = async () => {
    await initializeUserContexts();
    // on initial load force the current deal or campaign into the view history
    const item = getCampaignOrDealFromPathname(window.location.pathname);
    if (item) {
      await postViewHistoryItems(getCurrentUserId(), item.type, +item.id);
    }
    unifiedNavFlagStore.set(true);
    await navLinksStore.fetchNavLinks();
    selectPrimaryNavLabel();

    unsubscribeNavLinks = navLinksStore.subscribe(() => {
      updateSelectedNavOptions(
        $selectedPrimaryNavLabelStore,
        selectedSecondaryNavLabel
      );
    });
  };

  const updateSelectedNavOptions = (
    selectedPrimaryNavLabel: string,
    selectedSecondaryNavLabel: string
  ) => {
    selectedPrimaryNavOption = findPrimaryNavOption(
      $navLinksStore,
      selectedPrimaryNavLabel
    );

    if (selectedPrimaryNavOption && selectedSecondaryNavLabel)
      selectedSecondaryNavOption = findSecondaryNavOption(
        selectedPrimaryNavOption,
        selectedSecondaryNavLabel
      );
  };

  const onSelect = async ({detail}) => {
    switch (detail.viewHistoryType) {
      case ViewHistoryType.CAMPAIGN:
        selectedPrimaryNavLabelStore.set('Campaign');
        await navLinksStore.fetchNavLinks();
        return;
    }

    if (!detail.isFromSecondaryNav) return;

    switch (detail.label) {
      case TtwSources.PORTAL:
        redirectToContactsPortal();
        break;
      case TtwSources.CAMPAIGNS:
        isTtwContext = true;
        redirectCampaignsPage();
        break;
    }
  };

  const redirectToContactsPortal = () => {
    const url = new URL(`companies/${$selectedContext.id}/portal`, originURL);
    window.open(url.href, '_blank');
  };

  const redirectCampaignsPage = () => {
    const campaignsUrl = new URL(
      `v2/ttw/${$selectedContext.id}/campaigns`,
      originURL
    );
    window.location.href = campaignsUrl.toString();
  };

  const selectPrimaryNavLabel = () => {
    const path = pathname || window.location.pathname;

    if (path.startsWith(DEALS_SVELTEKIT_PATH)) {
      const primaryNavLabel = getDealPrimaryNavLabel(path);
      selectedPrimaryNavLabelStore.set(primaryNavLabel);
      const secondaryNavLabel = getDealSecondaryNavLabel(path);
      if (secondaryNavLabel) {
        selectedSecondaryNavLabel = secondaryNavLabel;
        isPrimaryNavCollapsedStore.set(true);
      }
      return;
    }

    if (
      path.startsWith(COMPANIES_SVELTEKIT_PATH) &&
      path.endsWith('/cap-table')
    ) {
      selectedPrimaryNavLabelStore.set('Cap Table');

      return;
    }

    if (
      path.includes('/financial_account_setup') ||
      path.includes('/dividend_rounds')
    ) {
      selectedPrimaryNavLabelStore.set('Dividends');
      return;
    }

    if (path.startsWith(TTW_SVELTEKIT_PATH) || path.endsWith('/reservations')) {
      isTtwContext = true;

      const finalSegment = path.split('/').pop();
      if (CampaignPaths.includes(finalSegment)) {
        selectedPrimaryNavLabelStore.set('Campaign');
      } else if (ENGAGE_PATHS.includes(finalSegment)) {
        selectedPrimaryNavLabelStore.set('Engage');
      }
      selectTtwSecondaryNavLabel(finalSegment);
      isPrimaryNavCollapsedStore.set(true);

      return;
    }

    selectedPrimaryNavLabelStore.set(selectedPrimaryNavLabel);
  };

  const selectTtwSecondaryNavLabel = (path: string) => {
    if (path === 'campaigns') {
      selectedSecondaryNavLabel = TtwSources.CAMPAIGNS;
    } else {
      Object.entries(onboardingPathsMap).forEach(([key, value]) => {
        if (path === key) {
          selectedSecondaryNavLabel = value;
        }
      });
    }
  };

  const onLaunchChecklistChange = (event: CustomEvent): void => {
    if (!isTtwContext) return;

    const parentPath = `/v2/ttw/${$selectedContext.id}/campaigns/${$currentCampaign.id}/settings/`;
    const resource = `${parentPath}${event.detail.section.name}`;
    const subStep = selectSubStep(event.detail.section.substeps);

    if (subStep && subStep.target) {
      context.redirectTo(subStep.target as string);
      return;
    }

    context.redirectTo(resource);
  };

  $: if ($selectedSideNavOptionStore !== null) {
    updateSelectedNavOptions(
      $selectedSideNavOptionStore.primaryNavOptionLabel,
      $selectedSideNavOptionStore.secondaryNavOptionLabel
    );
  }

  $: if (
    isTtwContext &&
    selectedPrimaryNavOption &&
    'launchChecklistProgress' in selectedPrimaryNavOption
  ) {
    selectedPrimaryNavOption.launchChecklistProgress = $settingsStore;
  }

  export const reinitializeFromPath = async (newPathname?: string) => {
    if (newPathname) pathname = newPathname;

    const item = getCampaignOrDealFromPathname(
      pathname || window.location.pathname
    );
    if (item) {
      const alreadyInHistory = get(viewHistoryItems).some(
        historyItem =>
          `${historyItem.id}` === item.id && historyItem.type === item.type
      );

      if (!alreadyInHistory) {
        await postViewHistoryItems(getCurrentUserId(), item.type, +item.id);
        await navLinksStore.fetchNavLinks();
      }
    }
    selectPrimaryNavLabel();
    updateSelectedNavOptions(
      $selectedPrimaryNavLabelStore,
      selectedSecondaryNavLabel
    );
  };
</script>

<CatalystApp class="h-100">
  {#if $navLinksStore.length > 0 && $selectedContext.id}
    <Navigation
      selectedContext={$selectedContext}
      hasContexts={$shortContextsList.length > 1}
      groups={$navLinksStore}
      isPrimaryNavCollapsed={$isPrimaryNavCollapsedStore}
      {selectedPrimaryNavOption}
      {selectedSecondaryNavOption}
      {isSvelteKitContext}
      {pathname}
      on:optionselect={onSelect}
      on:launchChecklistChange={onLaunchChecklistChange}
    >
      <SecondaryNavHeader
        slot="secondaryNavHeader"
        {selectedPrimaryNavOption}
        {isTtwContext}
      />
      <AddActionMenu slot="actionButtonMenu" />
      <UserContextMenu slot="contextSelectorMenu" />
    </Navigation>
  {/if}
</CatalystApp>
