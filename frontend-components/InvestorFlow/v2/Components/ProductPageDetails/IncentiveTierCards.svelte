<script lang="ts">
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import Carousel from 'Catalyst/components/Carousel/Carousel.svelte';
  import CarouselCard from 'Catalyst/components/CarouselCard/CarouselCard.svelte';
  import IncentiveTierCardContent from 'Components/InvestorFlow/v2/Components/ProductPageDetails/IncentiveTierCardContent.svelte';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  import {
    type GroupedTierEntries,
    TierType,
  } from 'Types/incentiveTier/incentiveTierTypes';
  import {whiteLabeling} from 'Store/WhiteLabelStore';
  import type {CssColor} from 'Catalyst/utility/theme';

  export let groupedIncentiveTiers: GroupedTierEntries = [];
  export let addPaddingBottom = true;
  export let selectedIndex: number = 1;
  export let satisfiedIndex: number = 1;
  const brandColor = $whiteLabeling.primary_color as CssColor;

  const shouldHideCarousel = (
    tierType: TierType,
    tiersLength: number
  ): boolean => {
    return tierType === TierType.FREE_SHARES_CODES && tiersLength > 2;
  };

  const mappings = {
    '--carousel-card-slots-base-bg-color':
      'var(--dm-bg-primary-color,var(--palettes-neutral-0))',
    '--carousel-card-variants-state-selected-outline-color':
      'var(--dm-primary-color,var(--palettes-brand-color-325))',
    '--icon-button-variants-style-outlined-on-surface-default':
      'var(--dm-primary-color,var(--palettes-brand-color-550))',
    '--icon-button-variants-style-outlined-surface-hover':
      'color-mix(in srgb, var(--dm-primary-color,var(--palettes-brand-color-450)) 12%, transparent)',
    '--icon-button-variants-style-outlined-surface-active':
      'color-mix(in srgb, var(--dm-primary-color,var(--palettes-brand-color-325)) 24%, transparent)',
  };
</script>

{#if groupedIncentiveTiers.length > 0}
  <CatalystApp
    brandColors={[
      {
        key: 'brand-color',
        value: brandColor,
      },
    ]}
  >
    {#each groupedIncentiveTiers as [tierType, incentiveTiers] (tierType)}
      {#if !shouldHideCarousel(tierType, incentiveTiers.length)}
        <div
          class="pb-[1rem] w-full [&:not(:first-child)]:pt-[1rem] [&:not(:last-child)]:border-b border-solid border-[color:var(--palettes-neutral-75)]"
          class:pb-[1rem]={addPaddingBottom}
        >
          {#if incentiveTiers.length > 1}
            <CatalystStyleOverwrite {mappings}>
              <Carousel
                bind:selectedIndex
                maxCardWidth={$$slots.default ? '18.75rem' : undefined}
                minCardWidth={$$slots.default ? '15rem' : undefined}
                buttonsOnEdge={$$slots.default}
                bind:satisfiedIndex
              >
                {#each incentiveTiers as incentiveTier}
                  <CarouselCard highlightCard={$$slots.default} on:click>
                    {#if $$slots.default}
                      <IncentiveTierCardContent
                        {incentiveTier}
                        let:incentiveTier
                      >
                        <slot {incentiveTier} />
                      </IncentiveTierCardContent>
                    {:else}
                      <IncentiveTierCardContent {incentiveTier} />
                    {/if}
                  </CarouselCard>
                {/each}
              </Carousel>
            </CatalystStyleOverwrite>
          {/if}
          {#if incentiveTiers.length === 1}
            <div
              class="border-[0.063rem] border-[--dm-primary-color,var(--palettes-brand-color-500)] border-solid bg-[--dm-bg-primary-color,var(--palettes-neutral-0,#ffffff)] rounded-[1rem]"
            >
              {#if $$slots.default}
                <IncentiveTierCardContent
                  incentiveTier={incentiveTiers[0]}
                  let:incentiveTier
                >
                  <slot {incentiveTier} />
                </IncentiveTierCardContent>
              {:else}
                <IncentiveTierCardContent incentiveTier={incentiveTiers[0]} />
              {/if}
            </div>
          {/if}
        </div>
      {/if}
    {/each}
  </CatalystApp>
{/if}
