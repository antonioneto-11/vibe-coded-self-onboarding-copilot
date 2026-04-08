<script lang="ts">
  import {Card} from 'Catalyst/components/Card';
  import {
    analyticsStore,
    otherEmails,
    reminderEmails,
    paymentEmails,
    campaignEmails,
    restrictedEmails,
    getEmailSectionID,
    loadingAnalytics,
    journeyGroupingsStore,
  } from 'Store/deals/settings/PlatformEmails/analyticsStore';
  import {
    PlatformEmailsKinds,
    dealDetailsStore as dealDetails,
    getEmailLabel,
    sectionsContent,
  } from 'Store/deals/settings/PlatformEmails/settingsStore';
  import AnalyticsCard from 'Components/Common/EmailActivities/AnalyticsCard.svelte';
  import AnalyticsSectionCard from 'Components/Common/EmailActivities/AnalyticsSectionCard.svelte';
  import AnalyticsJourneyCard from 'Components/Common/EmailActivities/AnalyticsJourneyCard.svelte';
  import AnalyticsHeader from 'Components/Common/EmailActivities/AnalyticsHeader.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {
    createObserver,
    intersectedSection,
    processObservedEntries,
  } from 'Utility/platformEmails/sections';
  import {overallSections} from 'Store/deals/settings/PlatformEmails/analyticsStore';
  import {onMount, onDestroy} from 'svelte';
  import {DealRaiseTypeCodes} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {baseURL} from 'Utility/fetchAuth';

  export let allAnalytics = true;
  export let dealId: number;

  const remainingEmails = () => {
    return otherEmails.filter(kind => {
      switch (kind) {
        case PlatformEmailsKinds.DocumentReminderEmail:
          return $dealDetails.alloySearchEnabled;
        case PlatformEmailsKinds.AccreditationDocumentsReminder:
          return $dealDetails.type === DealRaiseTypeCodes.REG_D_506_C;
        case PlatformEmailsKinds.WarrantExpiryReminder:
          return $dealDetails.type === DealRaiseTypeCodes.WARRANTS;
        default:
          return true;
      }
    });
  };

  const OFFSET_TOP = -70;
  const THRESHOLD = [0, 0.5, 1];

  let observerInstance: IntersectionObserver;

  const instantiateObserver = () => {
    const options = {
      offsetTop: OFFSET_TOP,
      threshold: THRESHOLD,
    };

    return createObserver(overallSections, processObservedEntries, options);
  };

  const redirectToDetails = (): void => {
    window.location.href = `${baseURL}/analytics`;
  };

  const fetchAnalytics = async (start: string, end: string): Promise<void> => {
    await analyticsStore.fetchAnalytics(dealId, start, end);
  };

  const handleFetchAnalytics = (event: CustomEvent) => {
    const dateRange = event.detail;

    fetchAnalytics(dateRange.startDate, dateRange.endDate);
  };

  onMount(async () => {
    await analyticsStore.fetchAnalytics(dealId);
    if (!allAnalytics) {
      intersectedSection.set(overallSections[0].sectionId);
      observerInstance = instantiateObserver();
    }
  });

  onDestroy(() => {
    if (!allAnalytics) {
      observerInstance.disconnect();
    }
  });
</script>

<Card fullWidthContent={true} class="group">
  <AnalyticsHeader
    {allAnalytics}
    on:action={redirectToDetails}
    on:rangeSelected={handleFetchAnalytics}
  />
  {#if $loadingAnalytics}
    <Spinner size="sm" />
  {:else}
    <AnalyticsCard
      kind="overview"
      stats={$analyticsStore['overview']}
      dataTestId="overview-analytics"
      sectionId="overview"
    />
    {#if !allAnalytics}
      <AnalyticsCard
        kind={PlatformEmailsKinds.IntroductionEmail}
        label={getEmailLabel(PlatformEmailsKinds.IntroductionEmail)}
        stats={$analyticsStore[PlatformEmailsKinds.IntroductionEmail]}
        dataTestId="introduction-email-analytics"
        sectionId="introduction-email"
      />
      <div class="summary-divider" data-testid="section-divider" />
      <AnalyticsCard
        kind={PlatformEmailsKinds.ManualEmail}
        label={getEmailLabel(PlatformEmailsKinds.ManualEmail)}
        stats={$analyticsStore[PlatformEmailsKinds.ManualEmail]}
        dataTestId="manual-email-analytics"
        sectionId="manual-email"
      />
      <div class="summary-divider" data-testid="section-divider" />
      <div
        class="py-2 bg-gray-50 scroll-mt-[55px]"
        data-testid="reminder-email-analytics"
        id="reminder-emails"
      >
        <span
          class="px-4 text-xs text-[var(--palettes-slate-blue-350)] font-medium"
          >Reminder emails</span
        >
        {#each reminderEmails as platformEmail}
          <AnalyticsCard
            kind={platformEmail}
            label={getEmailLabel(platformEmail)}
            stats={$analyticsStore[platformEmail]}
            dataTestId={`${platformEmail}-analytics-card`}
          />
          {#if $journeyGroupingsStore[platformEmail]}
            {@const journeyData = $journeyGroupingsStore[platformEmail]}
            <AnalyticsJourneyCard
              sections={journeyData.stepKinds}
              sectionTitle={journeyData.journeyTitle}
              dataTestId={`${platformEmail}-analytics`}
              sectionId={platformEmail}
              store={$analyticsStore}
            />
          {/if}
        {/each}
      </div>
      <div class="summary-divider" data-testid="section-divider" />
      <AnalyticsSectionCard
        section={paymentEmails}
        sectionTitle="Payment related emails"
        dataTestId="payment-related-analytics"
        sectionId="payment-related-emails"
        store={$analyticsStore}
        labelMap={sectionsContent}
      />
      <div class="summary-divider" data-testid="section-divider" />
      {#each remainingEmails() as prop}
        {#if $analyticsStore[prop]}
          <AnalyticsCard
            kind={prop}
            label={getEmailLabel(prop)}
            stats={$analyticsStore[prop]}
            sectionId={getEmailSectionID(prop)}
            dataTestId={`${getEmailSectionID(prop)}-analytics`}
          />
        {/if}
        <div class="summary-divider" data-testid="section-divider" />
      {/each}
      <div class="summary-divider" data-testid="section-divider" />
      <AnalyticsSectionCard
        section={restrictedEmails}
        sectionTitle="Restricted customization emails"
        dataTestId="restricted-customization-email-analytics"
        sectionId="restricted-customization-emails"
        store={$analyticsStore}
        labelMap={sectionsContent}
      />
      <div class="summary-divider" data-testid="section-divider" />
      {#if $dealDetails.type === DealRaiseTypeCodes.REG_CF}
        <AnalyticsSectionCard
          section={campaignEmails}
          sectionTitle="Campaign updates"
          dataTestId="campaign-email-analytics"
          sectionId="campaign-emails"
          rounded={true}
          store={$analyticsStore}
          labelMap={sectionsContent}
        />
      {/if}
    {/if}
  {/if}
</Card>

<style lang="scss">
  .summary-divider {
    height: 0.0625rem;
    align-self: stretch;
    background: var(--palettes-neutral-75);
  }
</style>
