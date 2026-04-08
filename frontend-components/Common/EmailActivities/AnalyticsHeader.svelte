<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import {Button} from 'Catalyst/components/Button';
  import type {ButtonProps} from 'Catalyst/components/Button';
  import RangesDropdown from 'Components/Common/RangesDropdown/RangesDropdown.svelte';
  import {datesRanges, defaultRange} from 'Utility/platformEmails/analytics';

  export let allAnalytics: boolean = true;
  export let showAnalyticsButton: boolean = false;

  const dispatch = createEventDispatcher();

  let analyticsButton = false;
  let icon: ButtonProps['trailingIcon'] = 'expand_more';
  let buttonLabel: string = defaultRange.label;
  let menuOpen: boolean = false;

  $: displayAllAnalytics = allAnalytics && analyticsButton;
  $: icon = menuOpen ? 'expand_less' : 'expand_more';

  const toggleAnalyticsButton = (): void => {
    analyticsButton = !analyticsButton;
  };

  const handleAction = () => {
    dispatch('action');
  };
</script>

<div
  class="pt-4 pb-2 px-4 flex flex-col md:flex-row gap-2 rounded-t-2xl"
  on:mouseenter={toggleAnalyticsButton}
  on:mouseleave={toggleAnalyticsButton}
  role="group"
>
  <div class="flex items-baseline gap-1 flex-grow">
    <h3 class="text-lg font-medium">Email Analytics</h3>
    <span class="text-xs text-[#98a2b3] font-medium"
      >All emails (aggregated)</span
    >
  </div>
  <div class="flex items-baseline gap-2">
    {#if displayAllAnalytics && !showAnalyticsButton}
      <Button
        size="xs"
        style="text"
        label="View all analytics"
        on:click={handleAction}
      />
    {/if}
    <RangesDropdown
      on:click={toggleAnalyticsButton}
      on:rangeSelected
      {datesRanges}
      {defaultRange}
      bind:buttonLabel
      bind:menuOpen
    >
      <div slot="trigger" class="h-8" data-testid="dates-range-button">
        <Button
          size="xs"
          style="text"
          trailingIcon={icon}
          label={buttonLabel}
        />
      </div>
    </RangesDropdown>
  </div>
</div>
