<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import Popover from 'Catalyst/components/Popover/Popover.svelte';
  import {dispatchTooltipOpened} from 'Utility/issuers/reinvestmentGtmEvents';

  export let value: string;
  export let label: string;
  export let icon: 'group_add' | 'payments' | 'trending_up';
  export let popoverTitle: string;
  export let popoverDescription: string;
  export let issuerId: number;
  export let frozenPredictedAmount: number | string;
  export let daysRemaining: number;
  export let tooltipName: string;

  const triggerId = `metric-badge-${Math.random().toString(36).slice(2, 9)}`;

  let hasFired = false;

  const handlePopoverShow = (event: CustomEvent<boolean>) => {
    if (!event.detail || hasFired) return;
    hasFired = true;
    dispatchTooltipOpened({
      issuer_id: issuerId,
      frozen_predicted_amount: frozenPredictedAmount,
      days_remaining: daysRemaining,
      tooltip_name: tooltipName,
    });
  };
</script>

<span id={triggerId} class="inline-block">
  <Badge
    semantic="brand"
    size="sm"
    leadingIcon={true}
    customLeadingIconGlyph={icon}
  >
    <span class="font-[number:var(--font-weight-bold)]">{value}</span>
    {' '}{label}
  </Badge>
</span>
<Popover
  trigger="hover"
  triggeredBy="#{triggerId}"
  placement="top"
  class="!max-w-[234px]"
  header={popoverTitle}
  on:show={handlePopoverShow}
>
  <div
    class="px-[var(--spacing-6)] py-[var(--spacing-2)] pb-[var(--spacing-4)]"
  >
    <p
      class="[font:var(--font-size-text-xs)] text-[--palettes-neutral-500] leading-5"
    >
      {popoverDescription}
    </p>
  </div>
</Popover>
