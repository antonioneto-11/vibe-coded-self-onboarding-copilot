<script lang="ts">
  import Analytics from 'Components/deals/settings/PlatformEmails/Sections/Analytics.svelte';
  import DomainSettings from 'Components/deals/settings/PlatformEmails/Sections/DomainSettings.svelte';
  import InvestmentEmails from 'Components/deals/settings/PlatformEmails/Sections/InvestmentEmails.svelte';
  import CampaignEmails from 'Components/deals/settings/PlatformEmails/Sections/CampaignEmails.svelte';
  import RestrictedEmails from 'Components/deals/settings/PlatformEmails/Sections/RestrictedEmails.svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {
    platformEmailsStore,
    loading as loadingPlatformEmails,
    cadencesChanged,
    dealDetailsStore as dealDetails,
  } from 'Store/deals/settings/PlatformEmails/settingsStore';
  import {onDestroy, onMount} from 'svelte';
  import {Sidebar} from 'Catalyst/components/Sidebar';
  import {SidebarGroup} from 'Catalyst/components/SidebarGroup';
  import {SidebarItem} from 'Catalyst/components/SidebarItem';
  import {FloatingFormActions} from 'Catalyst/components/FloatingFormActions';
  import {scrollElementIntoView} from 'Utility/element/scroll';
  import {
    createObserver,
    intersectedSection,
    overallSections,
    processObservedEntries,
  } from 'Utility/platformEmails/sections';
  import EditorFlow from 'Components/deals/settings/PlatformEmails/Common/EditorFlow.svelte';
  import {editing as editingDomainSettings} from 'Store/deals/settings/PlatformEmails/domainSettingsStore';
  import {DealRaiseTypeCodes} from 'Store/ibex/checkouts/investorCheckoutStore';
  import ToastNotification from 'Components/ToastNotification.svelte';
  import {buildYourOwnTileLabels} from 'Catalyst/components/TemplateTile/';
  import type {Company} from 'Store/companiesStore';
  import {currentCompany} from 'Store/companiesStore';
  import {camelizeKeys} from 'Utility/commons/transformKeys';

  export let dealId: number;
  export let company: Company;
  export let dealType: DealRaiseTypeCodes;
  export let alloySearchEnabled: boolean;
  export let isMasterDeal: boolean = false;
  export let canEditPersonalizedEmail: boolean;
  export let emailCommunicationJourneyEnabled: boolean;
  export let canEditPlatformEmails: boolean = false;
  export let canEditDomainSettings: boolean = false;

  const companyId = company.id;

  currentCompany.set(camelizeKeys(company));

  dealDetails.set({
    id: dealId,
    type: dealType,
    alloySearchEnabled,
    masterDeal: isMasterDeal,
    emailCommunicationJourneyEnabled,
  });

  buildYourOwnTileLabels.set({
    title: 'Build your own design',
    subtitle: 'Design the way the email looks and feels.',
  });

  const OFFSET_TOP = -70;
  const THRESHOLD = [0, 0.5, 1];
  const DOMAIN_SETTINGS_FORM_ID = 'domain-settings';

  const handleClick = sectionId => {
    scrollElementIntoView(sectionId);
  };

  let observerInstance: IntersectionObserver;

  const instantiateObserver = () => {
    const options = {
      offsetTop: OFFSET_TOP,
      threshold: THRESHOLD,
    };

    return createObserver(overallSections, processObservedEntries, options);
  };

  const showCampaignEmails =
    $dealDetails.type === DealRaiseTypeCodes.REG_CF || $dealDetails.masterDeal;

  const stickyNavSections = () => {
    if (showCampaignEmails) {
      return overallSections;
    }

    return overallSections.filter(
      section => section.sectionId !== 'campaign-updates'
    );
  };

  const handleSave = async () => {
    if ($cadencesChanged) {
      if (await platformEmailsStore.bulkUpdatePlatformEmails())
        cadencesChanged.set(false);
    }
  };

  onMount(async () => {
    await platformEmailsStore.loadPlatformEmails();
    intersectedSection.set(overallSections[0].sectionId);
    observerInstance = instantiateObserver();
  });

  onDestroy(() => {
    observerInstance.disconnect();
  });
</script>

<CatalystApp>
  <div class="flex pb-6 justify-center">
    <div class="flex flex-col gap-4 max-w-6xl grow">
      <Analytics {dealId} />
      <div id="set-domain" class="scroll-mt-[70px] max-w-[inherit]">
        <DomainSettings
          {dealId}
          {companyId}
          formId={DOMAIN_SETTINGS_FORM_ID}
          {canEditDomainSettings}
        />
      </div>
      {#if !$loadingPlatformEmails}
        <InvestmentEmails {canEditPersonalizedEmail} {canEditPlatformEmails} />
        <RestrictedEmails {canEditPlatformEmails} />
        {#if showCampaignEmails}
          <CampaignEmails {canEditPlatformEmails} />
        {/if}
      {/if}
      {#if ($editingDomainSettings && canEditDomainSettings) || ($cadencesChanged && canEditPlatformEmails)}
        <FloatingFormActions
          primaryLabel="Save"
          class="fixed bottom-4 w-full max-w-[inherit] left-[unset] right-[unset]"
          on:primary-action={handleSave}
          primaryType={$editingDomainSettings ? 'submit' : null}
          formId={$editingDomainSettings ? DOMAIN_SETTINGS_FORM_ID : null}
        />
      {/if}
    </div>
    <div
      class="px-4 hidden min-[1100px]:block max-w-56 flex-auto min-[1100px]:pl-4"
    >
      <Sidebar style="sticky" class="top-[70px]">
        <SidebarGroup label="Categories">
          {#each stickyNavSections() as section}
            <SidebarItem
              style="sticky"
              label={section.label}
              on:click={() => handleClick(section.sectionId)}
              selected={section.sectionId === $intersectedSection}
            />
          {/each}
        </SidebarGroup>
      </Sidebar>
    </div>
  </div>
  <EditorFlow {companyId} {canEditPlatformEmails} />
  <ToastNotification />
</CatalystApp>
