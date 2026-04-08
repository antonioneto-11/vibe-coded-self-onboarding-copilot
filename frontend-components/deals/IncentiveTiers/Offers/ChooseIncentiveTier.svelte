<script lang="ts">
  import {slide} from 'svelte/transition';
  import {incentiveOptionsStore} from 'Store/deals/incentiveTiers/optionsStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {toggleLoyaltyExclusivity} from 'Utility/deals/incentiveTiers/loyaltyExclusivity';
  import {Card} from 'Catalyst/components/Card';
  import {Icon} from 'Catalyst/components/Icon';
  import IncentiveOptionCard from 'Components/deals/IncentiveTiers/Common/IncentiveOptionCard.svelte';

  export let opened: boolean = false;
</script>

<Card class="rounded-2xl border-1 border-[#EAECF5] bg-[#FCFCFD] w-full p-0">
  <div
    data-testid="choose-incentive-tier"
    class="flex items-center gap-2 self-stretch !px-5 !py-4 focus-visible:outline-none"
    use:accessibilityClick={() => (opened = !opened)}
  >
    <Icon class="text-[#98A2B3]" name="add" size="24dp" density="compact" />
    <p class="text-[#344054] text-base font-medium !p-0">New incentive</p>
  </div>

  {#if opened && $incentiveOptionsStore.length > 0}
    <div transition:slide>
      <div class="flex flex-col items-start gap-2 !px-5 !pb-5">
        <!-- <p class="text-[#667085] text-sm font-normal">
          You can combine up to 2 incentive types at one time.
        </p> -->

        {#each $incentiveOptionsStore as option}
          <IncentiveOptionCard
            icon={option.icon}
            title={option.title}
            body={option.body}
            bind:checked={option.checked}
            bind:disabled={option.disabled}
            on:change={() => toggleLoyaltyExclusivity(option)}
          />
        {/each}
      </div>
    </div>
  {/if}
</Card>
