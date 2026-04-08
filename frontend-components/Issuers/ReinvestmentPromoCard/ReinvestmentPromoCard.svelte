<script lang="ts">
  import {onMount} from 'svelte';
  import {Button} from 'Catalyst/components/Button';
  import {Card} from 'Catalyst/components/Card';
  import {CountdownTimer} from 'Catalyst/components/CountdownTimer';
  import {Icon} from 'Catalyst/components/Icon';
  import MetricBadgeWithPopover from './MetricBadgeWithPopover.svelte';
  import TimerInfoPopover from './TimerInfoPopover.svelte';
  import {
    dispatchBannerRendered,
    dispatchCtaClicked,
    dispatchTooltipOpened,
  } from 'Utility/issuers/reinvestmentGtmEvents';
  import type {MonthlyTrendPoint} from 'Types/dynamicBlocks';
  import {alertStore} from 'Store/LocalAlertStore';
  import {contactSales} from 'Utility/issuerReinvestmentForecasts';
  import {setMutation} from 'Utility/query';

  const timerInfoTriggerId = 'reinvestment-timer-info-trigger';

  export let companyId: number;
  export let forecastId: number;
  export let frozenPredictedAmount: number | string;
  export let totalPastInvestorsCount: number;
  export let highPropensityCount: number;
  export let accreditedCount: number;
  export let whalesCount: number;
  export let monthlyTrendCurve: MonthlyTrendPoint[];
  export let expiresAt: string;

  let contacted = false;

  const contactSalesMutation = setMutation<{success: boolean}, Error, number>(
    ['issuerReinvestmentForecasts', forecastId],
    () => contactSales(forecastId)
  );

  function handleContactSales() {
    if ($contactSalesMutation.isPending || contacted) return;
    dispatchCtaClicked(eventPayload);

    $contactSalesMutation.mutate(undefined, {
      onSuccess: () => {
        contacted = true;
        alertStore.setAlert({
          type: 'success',
          message:
            'Your request has been submitted. A sales specialist will be in touch shortly.',
        });
      },
      onError: () => {
        alertStore.setAlert({
          type: 'danger',
          message: 'Something went wrong. Please try again.',
        });
      },
    });
  }

  let ctaIcon: 'check' | 'hourglass_top' | 'support_agent';

  $: ctaLabel = contacted
    ? 'Contacted'
    : $contactSalesMutation.isPending
      ? 'Contacting...'
      : 'Contact Sales Specialist';
  $: ctaIcon = contacted
    ? 'check'
    : $contactSalesMutation.isPending
      ? 'hourglass_top'
      : 'support_agent';
  $: ctaDisabled = $contactSalesMutation.isPending || contacted;

  const formatPredictedAmount = (amount: number | string): string => {
    const value = typeof amount === 'string' ? parseFloat(amount) : amount;
    if (value >= 1_000_000) return `$${(value / 1_000_000).toFixed(1)}M`;
    if (value >= 1_000) return `$${(value / 1_000).toFixed(1)}K`;
    return `$${value.toLocaleString()}`;
  };

  $: headline = `You can raise ${formatPredictedAmount(frozenPredictedAmount)} from your existing community `;
  $: subtext = `${totalPastInvestorsCount} investors from your previous deals are showing strong engagement signals and re-investment potential.`;
  $: metrics = [
    {
      value: String(accreditedCount),
      label: 'Accredited investors',
      icon: 'group_add' as const,
      popoverTitle: 'Accredited Investors',
      popoverDescription:
        'Investors who meet SEC requirements for accredited status based on income or net worth.',
    },
    {
      value: String(whalesCount),
      label: 'Whales (>$25k avg)',
      icon: 'payments' as const,
      popoverTitle: 'Whale Investors',
      popoverDescription:
        'High-value investors who have invested more than $25,000 on average across previous deals.',
    },
    {
      value: String(highPropensityCount),
      label: 'High-Propensity',
      icon: 'trending_up' as const,
      popoverTitle: 'High-Propensity Investors',
      popoverDescription:
        'Investors showing behavioral signals and AI-predicted likelihood to reinvest in your next deal.',
    },
  ];
  $: windowEndsAt = expiresAt;
  $: daysRemaining = Math.max(
    0,
    Math.ceil(
      (new Date(expiresAt).getTime() - Date.now()) / (1000 * 60 * 60 * 24)
    )
  );

  $: eventPayload = {
    issuer_id: companyId,
    frozen_predicted_amount: frozenPredictedAmount,
    days_remaining: daysRemaining,
  };

  onMount(() => {
    dispatchBannerRendered(eventPayload);
  });

  let timerTooltipFired = false;

  const handleTimerPopoverShow = (event: CustomEvent<boolean>) => {
    if (!event.detail || timerTooltipFired) return;
    timerTooltipFired = true;
    dispatchTooltipOpened({
      ...eventPayload,
      tooltip_name: 'optimal_window',
    });
  };
</script>

<Card
  background="promoBrand"
  fullWidthContent={true}
  class="px-[var(--spacing-10)] py-[var(--spacing-8)]"
>
  <div class="@container w-full">
    <div
      class="flex flex-col items-stretch gap-[var(--spacing-8)] @[640px]:flex-row @[640px]:items-center @[640px]:justify-between"
    >
      <div class="flex min-w-0 flex-1 flex-col gap-[var(--spacing-5)]">
        <div class="flex flex-col gap-[var(--spacing-5)]">
          <h2
            class="[font:var(--font-size-text-4xl)] text-[--palettes-brand-color-0]"
          >
            <span class="font-[number:var(--font-weight-bold)]">{headline}</span
            >
          </h2>
          <p
            class="[font:var(--font-size-text-sm)] text-[--palettes-brand-color-0]"
          >
            {subtext}
          </p>
        </div>
        <div class="flex flex-wrap gap-[var(--spacing-2)]">
          {#each metrics as metric}
            <MetricBadgeWithPopover
              value={metric.value}
              label={metric.label}
              icon={metric.icon}
              popoverTitle={metric.popoverTitle}
              popoverDescription={metric.popoverDescription}
              issuerId={companyId}
              {frozenPredictedAmount}
              {daysRemaining}
              tooltipName={metric.label}
            />
          {/each}
        </div>
      </div>

      <div
        class="h-px w-full shrink-0 [background-color:color-mix(in_oklab,var(--palettes-brand-color-0)_30%,transparent)] @[640px]:h-[var(--spacing-52)] @[640px]:w-px"
        aria-hidden="true"
      />

      <div
        class="flex w-full shrink-0 flex-col gap-[var(--spacing-3)] @[640px]:w-[var(--spacing-60)]"
      >
        {#if monthlyTrendCurve && monthlyTrendCurve.length > 0}
          <div class="flex items-center gap-[var(--spacing-2)]">
            <Icon
              name="history"
              size="20dp"
              class="shrink-0 text-[--palettes-brand-color-0]"
            />
            <span
              class="[font:var(--font-size-text-sm)] text-[--palettes-brand-color-0]"
            >
              Optimal window ends in:
            </span>
            <span id={timerInfoTriggerId} class="inline-flex">
              <button
                type="button"
                class="flex items-center justify-center"
                aria-label="More information about optimal window"
              >
                <Icon
                  name="info"
                  size="20dp"
                  class="text-[--palettes-brand-color-0]"
                />
              </button>
            </span>
            <TimerInfoPopover
              triggerId={timerInfoTriggerId}
              {monthlyTrendCurve}
              on:show={handleTimerPopoverShow}
            />
          </div>
        {/if}
        <CountdownTimer endAt={windowEndsAt} variant="inverted" />
        <Button
          style="tonal"
          semantic="brand"
          size="36dp"
          label={ctaLabel}
          leadingIcon={ctaIcon}
          disabled={ctaDisabled}
          on:click={handleContactSales}
        />
      </div>
    </div>
  </div>
</Card>
