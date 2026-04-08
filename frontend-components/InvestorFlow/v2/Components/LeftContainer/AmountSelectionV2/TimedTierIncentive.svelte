<script lang="ts">
  import {incentiveTierStore} from 'Store/incentiveTierStore';
  import {TierType} from 'Types/incentiveTier/incentiveTierTypes';
  import {calculateTimeRemaining} from 'Utility/freeSharesCard/tierUtils';
  import {onMount, onDestroy} from 'svelte';

  $: hasTimedTier = $incentiveTierStore.items.find(
    tier => tier.tierType === TierType.TIME
  );
  $: discountPercentage = hasTimedTier && hasTimedTier.discountPercentage;
  $: endAt = hasTimedTier && hasTimedTier.endAt;
  $: incentiveName = hasTimedTier && hasTimedTier.name;
  $: merchandiseListLength =
    hasTimedTier && hasTimedTier.merchandiseList?.length;

  let formattedTime = '';
  let interval: ReturnType<typeof setInterval>;

  const updateTimeRemaining = () => {
    const timeData = calculateTimeRemaining(endAt);

    if (timeData.diff <= 0) {
      formattedTime = '';
      clearInterval(interval);
    } else {
      const timeParts = [];
      if (timeData.days > 0) {
        timeParts.push(`${timeData.days}d`);
      }
      timeParts.push(`${timeData.hours}h`);
      timeParts.push(`${timeData.minutes}m`);
      formattedTime = timeParts.join(' ');
    }
  };

  onMount(() => {
    const timeData = calculateTimeRemaining(endAt);
    if (timeData.diff > 0) {
      updateTimeRemaining();
      interval = setInterval(updateTimeRemaining, 1000);
    } else {
      formattedTime = '';
      clearInterval(interval);
    }
  });

  onDestroy(() => {
    clearInterval(interval);
  });

  $: timedTierMessage = discountPercentage
    ? `${discountPercentage * 100}%`
    : '';

  $: perksMessage = merchandiseListLength
    ? `${merchandiseListLength} Perks`
    : '';
</script>

{#if hasTimedTier && formattedTime}
  <div
    class="w-full bg-[--palettes-brand-color-75] flex justify-center py-1 px-2 rounded-none md:rounded-t-sm"
  >
    <div
      class="py-0.5 px-1.5 space-x-[--badge-variants-size-xs-item-spacing] bg-[--palettes-neutral-0]
      rounded-[--badge-slots-base-border-radius]
      "
    >
      <p
        class="
      font-[--badge-slots-label-font-weight] mx-auto rounded text-[--palettes-neutral-500] text-xs text-center"
        data-testid="timed-tier-incentive-text"
      >
        {incentiveName}
        {timedTierMessage}
        {discountPercentage && merchandiseListLength ? '+' : ''}
        {perksMessage}
        - expires in {formattedTime}
      </p>
    </div>
  </div>
{/if}
