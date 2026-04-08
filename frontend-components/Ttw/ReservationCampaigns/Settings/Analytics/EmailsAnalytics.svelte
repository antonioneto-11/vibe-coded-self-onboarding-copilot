<script lang="ts">
  import {onMount} from 'svelte';
  import {Card} from 'Catalyst/components/Card';
  import AnalyticsCard from 'Components/Common/EmailActivities/AnalyticsCard.svelte';
  import AnalyticsSectionCard from 'Components/Common/EmailActivities/AnalyticsSectionCard.svelte';
  import AnalyticsHeader from 'Components/Common/EmailActivities/AnalyticsHeader.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {
    analyticsStore,
    reminderEmails,
    TtwCampaignEmailKinds,
    loadingAnalytics,
    sectionsLabels,
  } from 'Store/ttw/emailsAnalyticsStore';
  import {transitionParams} from 'Components/Common/Transitions/transitionParams';
  import {slide} from 'svelte/transition';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import ChevronDownIcon from 'Components/Common/icons/ChevronDownIcon.svelte';

  export let campaignId: number;

  let detailsOpened: boolean = false;

  const handleOpenDetails = (): void => {
    detailsOpened = !detailsOpened;
  };

  const fetchAnalytics = async (start: string, end: string): Promise<void> => {
    await analyticsStore.load(campaignId, start, end);
  };

  const handleFetchAnalytics = (event: CustomEvent) => {
    const dateRange = event.detail;

    fetchAnalytics(dateRange.startDate, dateRange.endDate);
  };

  onMount(async () => {
    await analyticsStore.load(campaignId);
  });
</script>

<Card fullWidthContent={true} class="group">
  <AnalyticsHeader
    allAnalytics={detailsOpened}
    on:action={handleOpenDetails}
    on:rangeSelected={handleFetchAnalytics}
    showAnalyticsButton
  />
  {#if $loadingAnalytics}
    <Spinner size="sm" />
  {:else}
    <AnalyticsCard
      kind="overview"
      stats={$analyticsStore['overview']}
      dataTestId="overview-analytics"
      sectionId="overview"
      includeTooltips
    />
    <div
      class="card-dropdown"
      data-testid="card-dropdown"
      use:accessibilityClick={handleOpenDetails}
    >
      <span class="text">View all email analytics</span>
      <div class="dropwdown-icon" class:opened={detailsOpened}>
        <ChevronDownIcon />
      </div>
    </div>
    {#if detailsOpened}
      <div transition:slide={transitionParams} on:introend>
        <AnalyticsCard
          kind={TtwCampaignEmailKinds.IntroductionEmail}
          label={sectionsLabels[TtwCampaignEmailKinds.IntroductionEmail]}
          stats={$analyticsStore[TtwCampaignEmailKinds.IntroductionEmail]}
          dataTestId="introduction-email-analytics"
          sectionId="introduction-email"
        />
        <div class="summary-divider" data-testid="section-divider" />
        <AnalyticsSectionCard
          section={reminderEmails}
          sectionTitle="Reminder emails"
          dataTestId="reminder-email-analytics"
          sectionId="reminder-emails"
          store={$analyticsStore}
          labelMap={sectionsLabels}
        />
        <div class="summary-divider" data-testid="section-divider" />
        <AnalyticsCard
          kind={TtwCampaignEmailKinds.ConfirmationEmail}
          label={sectionsLabels[TtwCampaignEmailKinds.ConfirmationEmail]}
          stats={$analyticsStore[TtwCampaignEmailKinds.ConfirmationEmail]}
          dataTestId="confirmation-email-analytics"
          sectionId="confirmation-email"
        />
      </div>
    {/if}
  {/if}
</Card>

<style lang="scss">
  .summary-divider {
    height: 0.0625rem;
    align-self: stretch;
    background: #eaecf0;
  }

  .card-dropdown {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background-color: #f9fafb;
    padding: 1rem 24px 1rem 18px;

    & .text {
      font-size: 14px;
      font-weight: 500;
      color: #475467;
      line-height: 20px;
    }

    & .dropwdown-icon {
      & :global(.chevron-down) {
        transition: transform 0.1s ease-in;
      }
    }

    & .dropwdown-icon.opened {
      & :global(.chevron-down) {
        transform: rotate(180deg);
      }
    }
  }
</style>
