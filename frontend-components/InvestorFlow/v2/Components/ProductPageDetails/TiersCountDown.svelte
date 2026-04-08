<script lang="ts">
  import {onDestroy, onMount} from 'svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {calculateTimeRemaining} from 'Utility/freeSharesCard/tierUtils';
  export let EndAt: string;

  let formattedTime = '';
  let intervalId: ReturnType<typeof setInterval>;

  $: endDate = new Date(EndAt);
  $: isValidEndDate = endDate instanceof Date && !isNaN(endDate.getTime());

  const updateTimeRemaining = () => {
    const timeData = calculateTimeRemaining(EndAt);
    if (timeData.diff <= 0) {
      formattedTime = '00 hrs 00 mins 00 secs';
      if (intervalId !== null) {
        clearInterval(intervalId);
        intervalId = null;
      }
    } else {
      formattedTime = `${
        timeData.days > 0 ? `${timeData.days} days ` : ''
      }${timeData.hours.toString().padStart(2, '0')} hrs ${timeData.minutes
        .toString()
        .padStart(2, '0')} mins ${timeData.seconds
        .toString()
        .padStart(2, '0')} secs`;
    }
  };

  onMount(() => {
    updateTimeRemaining();
    intervalId = setInterval(updateTimeRemaining, 1000);
  });

  onDestroy(() => {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  });
</script>

<CatalystApp>
  <div
    class="flex items-center gap-2 text-gray-400 rounded-[1.5rem] border !border-[--dm-primary-color,var(--palettes-brand-color-500)] px-[1rem] py-[0.25rem]"
    data-testid="tiers-countdown"
  >
    <Icon name="clock_loader_10" />
    <span
      class="text-[0.75rem] font-[Inter] font-semibold leading-[1.25rem] text-[--dm-primary-color,var(--palettes-brand-color-400)] tabular-nums whitespace-nowrap"
    >
      {#if isValidEndDate}
        {formattedTime}
      {:else}
        0 days 00 hrs 00 mins 00 secs
      {/if}
    </span>
  </div>
</CatalystApp>
