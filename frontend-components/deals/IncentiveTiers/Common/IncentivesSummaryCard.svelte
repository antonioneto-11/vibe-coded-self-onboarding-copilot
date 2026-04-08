<script lang="ts">
  import {Icon} from 'Catalyst/components/Icon';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import IncentiveList from 'Components/IncentiveTiers/IncentiveList.svelte';
  import {SectionNotice} from 'Catalyst/components/SectionNotice';
  import {
    getTierByType,
    hasFreeSharesTier,
  } from 'Store/deals/incentiveTiers/tierTypesUtils';
  import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';
  import {LoyaltyType, TierType} from 'Types/incentiveTier/incentiveTierTypes';
  import {dollarMask, integerMask} from 'Utility/formatters/mask';
  import CatalystStyleOverwrite from 'Components/InvestorFlow/CatalystStyleOverwrite.svelte';
  export let incentiveTiers: IncentiveTier[] = [];
  export let investmentAmount: number;
  export let currencySymbol: string;
  export let securityType: string;
  export let originalShares: number | undefined = undefined;
  export let shares: number | undefined = undefined;
  export let bonusShares: number = 0;
  export let maximumDiscountPercentage: number = 0;
  export let investmentText: string = 'Your total benefits:';
  export let collapsible = true;
  export let isCheckout: boolean = false;
  let showIncentives = false;
  const getLoyaltyTierText = (tier: IncentiveTier) => {
    if (!tier) return '';
    switch (tier.loyaltyType) {
      case LoyaltyType.RESERVATION:
        return 'Reservation campaign';
      case LoyaltyType.EXISTING:
        return 'Existing investor';
      case LoyaltyType.REPEAT:
        return 'Repeat investor';
      default:
        return '';
    }
  };
  $: code = getTierByType(incentiveTiers, TierType.FREE_SHARES_CODES)?.code;

  const mappings = {
    '--section-notice-variants-semantic-neutral-base-bg-color':
      '--dm-bg-secondary-color',
    '--section-notice-variants-semantic-neutral-message-color':
      '--dm-text-primary-color',
    '--section-notice-variants-semantic-neutral-icon-color':
      '--dm-text-primary-color',
    '--section-notice-variants-semantic-info-base-bg-color':
      '--dm-bg-secondary-color',
    '--section-notice-variants-semantic-info-message-color':
      '--dm-text-primary-color',
    '--section-notice-variants-semantic-info-icon-color':
      '--dm-text-primary-color',
  };
</script>

{#if incentiveTiers.length > 0}
  <SlideWrapper>
    {#if isCheckout}
      <h3
        class="text-[--dm-text-primary-color,var(--palettes-neutral-700)] font-[--dm-font-family,'Helvetica Neue'] text-[0.875rem] font-normal leading-[1.25rem]"
        data-testid="incentive-investment-summary"
      >
        Investment Summary:
      </h3>
    {/if}
    <div
      class="p-[1rem] rounded-[1rem] border border-[--palettes-neutral-200] bg-[--dm-bg-primary-color,var(--palettes-neutral-0)]"
    >
      {#if isCheckout}
        <div
          class="flex justify-between items-center mb-3 total-benefits-toggle"
        >
          <h1
            class="block text-[--dm-text-primary-color,var(--palettes-neutral-800)] font-[--dm-font-family,'Inter'] text-base font-medium leading-6"
            style="font-family: Inter, sans-serif;"
          >
            {investmentText}
          </h1>

          {#if collapsible}
            <button
              on:click={() => (showIncentives = !showIncentives)}
              class="text-center font-[--dm-font-family,'Inter'] text-[0.875rem] font-medium leading-[1.25rem] text-[--dm-text-secondary-color,var(--palettes-brand-color-600)] cursor-pointer"
            >
              {#if showIncentives}hide{:else}show{/if}
            </button>
          {/if}
        </div>
      {/if}

      <div
        class="rounded-[1rem] border border-[--palettes-neutral-200] bg-[--dm-bg-secondary-color,var(--palettes-neutral-25)] p-[1rem]"
      >
        {#if !hasFreeSharesTier(incentiveTiers)}
          <div class="flex justify-between items-center">
            <span
              class="text-[--dm-text-primary-color,var(--palettes-neutral-700)] font-[--dm-font-family,'Inter'] text-[0.875rem] font-normal leading-[1.25rem]"
              >Investment</span
            >
            <span
              class="text-[--dm-text-primary-color,var(--palettes-neutral-800)] font-[--dm-font-family,'Inter'] text-[0.875rem] font-normal leading-[1.25rem]"
              >{dollarMask(investmentAmount, currencySymbol)}</span
            >
          </div>
        {/if}
        <div class="flex justify-between items-center">
          <span
            class="text-[--dm-text-primary-color,var(--palettes-neutral-700)] font-[--dm-font-family,'Inter'] text-[0.875rem] font-normal leading-[1.25rem]"
            >{securityType}</span
          >
          <span data-testid="number-of-securities" class="num-securities">
            {#if originalShares !== undefined && shares !== undefined && originalShares !== shares}
              <s
                class="text-[--dm-text-secondary-color,var(--palettes-neutral-450)] font-[--dm-font-family,'Inter'] text-[0.875rem] font-normal leading-[1.25rem]"
              >
                {integerMask(originalShares)}</s
              >
            {/if}
            {#if shares !== undefined}
              <span
                class="text-[--dm-text-primary-color,var(--palettes-neutral-800)] font-[--dm-font-family,'Inter'] text-[0.875rem] font-normal leading-[1.25rem]"
                data-testid="final-shares-count"
              >
                {integerMask(shares)}</span
              >
            {/if}
          </span>
        </div>
        {#if bonusShares > 0}
          <div
            class="flex justify-between items-center"
            data-testid="issued-at-close"
          >
            <span
              class="text-[--dm-text-secondary-color,var(--palettes-neutral-525)] font-[--dm-font-family,'Inter'] text-[0.875rem] font-normal leading-[1.25rem]"
              >Issued at closing</span
            >
            <span
              class="text-[--dm-text-secondary-color,var(--palettes-neutral-525)] font-[--dm-font-family,'Inter'] text-[0.875rem] font-normal leading-[1.25rem]"
              data-testid="issued-at-close-shares"
              >+{integerMask(bonusShares)} extra</span
            >
          </div>
        {/if}
        {#if getTierByType(incentiveTiers, TierType.FREE_SHARES_CODES)?.code}
          <div class="flex justify-between items-center">
            <span
              class="text-[--dm-text-primary-color,var(--palettes-neutral-700)] font-[--dm-font-family,'Inter'] text-[0.875rem] font-normal leading-[1.25rem]"
              >Code</span
            >
            <div class="flex items-center gap-[0.5rem]">
              <Icon
                name="check_circle"
                filled={true}
                class="text-[--palettes-brand-color-500]"
              />
              <span
                class="text-[--dm-text-primary-color,var(--palettes-neutral-800)] font-[--dm-font-family,'Inter'] text-[0.875rem] font-normal leading-[1.25rem]"
                data-testid="free-shares-discount-code">{code}</span
              >
            </div>
          </div>
        {:else if getTierByType(incentiveTiers, TierType.LOYALTY)}
          <div class="flex justify-between items-center">
            <span
              class="text-[--dm-text-primary-color,var(--palettes-neutral-700)] font-[--dm-font-family,'Inter'] text-[0.875rem] font-normal leading-[1.25rem]"
              >Loyalty incentive</span
            >
            <div class="flex items-center gap-[0.5rem]">
              <Icon
                name="check_circle"
                filled={true}
                class="text-[--dm-primary-color,var(--palettes-brand-color-500)]"
              />
              <span
                class="text-[--dm-text-primary-color,var(--palettes-neutral-800)] font-[--dm-font-family,'Inter'] text-[0.875rem] font-normal leading-[1.25rem]"
                >{getLoyaltyTierText(
                  getTierByType(incentiveTiers, TierType.LOYALTY)
                )}</span
              >
            </div>
          </div>
        {/if}
      </div>
      <div
        class="mt-[1rem] incentive-list-wrapper"
        class:open={!collapsible || showIncentives}
        data-testid="incentive-list-wrapper"
      >
        <div class="inner">
          <IncentiveList
            listIcon="check_circle"
            title={investmentText}
            {incentiveTiers}
            excludeCardTitleOnMobile
            {maximumDiscountPercentage}
          />
        </div>
      </div>
      {#if bonusShares > 0}
        <div class="mt-[1rem]" data-testid="volume-bonus-text">
          <CatalystStyleOverwrite {mappings}>
            <SectionNotice semantic="info">
              Additional volume perks will be issued at closing.
            </SectionNotice>
          </CatalystStyleOverwrite>
        </div>
      {/if}
    </div>
  </SlideWrapper>
{/if}

<style>
  .incentive-list-wrapper {
    display: grid;
    grid-template-rows: 0fr;
    transition: grid-template-rows 0.5s ease-in-out;
    overflow: hidden;
  }
  .incentive-list-wrapper.open {
    grid-template-rows: 1fr;
  }
  .incentive-list-wrapper .inner {
    min-height: 0;
  }
  @container (min-width: 768px) {
    .total-benefits-toggle {
      display: none;
    }
    .incentive-list-wrapper {
      grid-template-rows: 1fr;
    }
  }
</style>
