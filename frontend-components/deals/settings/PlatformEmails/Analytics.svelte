<script lang="ts">
  import Analytics from 'Components/deals/settings/PlatformEmails/Sections/Analytics.svelte';
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {dealDetailsStore as dealDetails} from 'Store/deals/settings/PlatformEmails/settingsStore';
  import {Sidebar} from 'Catalyst/components/Sidebar';
  import {SidebarGroup} from 'Catalyst/components/SidebarGroup';
  import {SidebarItem} from 'Catalyst/components/SidebarItem';
  import {overallSections} from 'Store/deals/settings/PlatformEmails/analyticsStore';
  import {intersectedSection} from 'Utility/platformEmails/sections';
  import {scrollElementIntoView} from 'Utility/element/scroll';
  import {DealRaiseTypeCodes} from 'Store/ibex/checkouts/investorCheckoutStore';

  export let dealId: number;
  export let companyId: number;
  export let dealType: DealRaiseTypeCodes;
  export let alloySearchEnabled: boolean;
  export let isMasterDeal: boolean = false;

  dealDetails.set({
    id: dealId,
    type: dealType,
    alloySearchEnabled,
    masterDeal: isMasterDeal,
  });

  const stickyNavSections = () => {
    return overallSections.filter(section => {
      switch (section.sectionId) {
        case 'campaign-emails':
          return dealType === DealRaiseTypeCodes.REG_CF;
        case 'accreditation-documents-reminder':
          return dealType === DealRaiseTypeCodes.REG_D_506_C;
        case 'document-reminder-email':
          return alloySearchEnabled;
        case 'warrant-expiry-reminder':
          return dealType === DealRaiseTypeCodes.WARRANTS;
        default:
          return true;
      }
    });
  };

  const handleClick = sectionId => {
    scrollElementIntoView(sectionId);
  };
</script>

<CatalystApp>
  <div class="flex pb-6 justify-center">
    <div class="flex flex-col gap-4 max-w-6xl min-w-0 flex-auto">
      <Analytics allAnalytics={false} {dealId} />
    </div>
    <div
      class="px-4 hidden lg:block max-w-56 flex-auto lg:pl-4"
      data-testid="sidebar-email-settings"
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
</CatalystApp>
