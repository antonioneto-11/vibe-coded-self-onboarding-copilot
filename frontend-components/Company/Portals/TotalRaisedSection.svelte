<script lang="ts">
  import {CatalystApp} from 'Catalyst/components/CatalystApp';
  import {Icon} from 'Catalyst/components/Icon';
  import type {
    MinimumInvestment,
    SharePrice,
    TotalRaisedItem,
  } from 'Store/company/portalTypes';
  import StatCard from './StatCard.svelte';

  export let totalRaisedData: TotalRaisedItem[] = [];
  export let dealCount: number = 0;
  export let investmentCount: number = 0;
  export let currentSharePrice: SharePrice = null;
  export let minimumInvestment: MinimumInvestment = null;
</script>

<CatalystApp>
  <div class="mb-6" data-testid="total-raised-section">
    <div
      class="rounded-xl p-6 bg-[--palettes-slate-blue-25] border !border-[--palettes-slate-blue-50]"
    >
      <div
        class="flex flex-col xl:flex-row xl:items-start xl:justify-center xl:gap-8"
      >
        <div
          class="flex items-start gap-3.5 justify-center group max-xl:pb-4 max-xl:border-b !border-[--palettes-slate-blue-50]"
          id="total-raised-stat"
        >
          <div class="icon-wrapper">
            <Icon name="payments" size="24dp" filled={true} />
          </div>
          <div class="flex flex-col gap-0.5">
            {#each totalRaisedData as item}
              <span
                class="text-xl font-medium text-slate-800 leading-tight whitespace-nowrap"
              >
                {item.formattedAmount}
                <span class="text-sm font-medium text-slate-500"
                  >{item.currency}</span
                >
              </span>
            {:else}
              <span class="text-xl font-medium text-slate-800 leading-tight"
                >$0.00</span
              >
            {/each}
            <span
              class="text-xs font-medium text-slate-400 uppercase tracking-wide whitespace-nowrap"
              >Total Raised</span
            >
          </div>
        </div>

        <div
          class="hidden xl:block w-px h-12 bg-[--palettes-slate-blue-50] shrink-0"
        />

        <div
          class="grid grid-cols-2 gap-4 max-xl:pt-4 xl:flex xl:items-start xl:justify-center xl:gap-8"
        >
          <StatCard
            value={dealCount}
            label="Deals"
            iconName="description"
            tooltipText="Total number of fundraising portals."
            statId="deals-stat"
          />

          <div
            class="hidden xl:block w-px h-12 bg-[--palettes-slate-blue-50] shrink-0"
          />

          <StatCard
            value={investmentCount}
            label="Investments"
            iconName="groups"
            tooltipText="Unique investments with transactions."
            statId="investments-stat"
          />

          {#if currentSharePrice}
            <div
              class="hidden xl:block w-px h-12 bg-[--palettes-slate-blue-50] shrink-0"
            />

            <StatCard
              value={currentSharePrice.formatted}
              label="Share Price"
              iconName="trending_up"
              tooltipText="Current share price for the active raise."
              statId="share-price-stat"
            />
          {/if}

          {#if minimumInvestment}
            <div
              class="hidden xl:block w-px h-12 bg-[--palettes-slate-blue-50] shrink-0"
            />

            <StatCard
              value={minimumInvestment.formatted}
              label="Min Investment"
              iconName="account_balance_wallet"
              tooltipText="Minimum investment amount for the active raise."
              statId="min-investment-stat"
            />
          {/if}
        </div>
      </div>
    </div>
  </div>
</CatalystApp>

<style lang="postcss">
  .icon-wrapper {
    @apply flex items-center justify-center w-12 h-12 rounded-[10px] shrink-0 opacity-70 transition-opacity duration-200;
    background-color: var(--primary-container-default, #e2f4f1);
    color: var(--on-primary-container-default, #006a62);
  }

  .group:hover .icon-wrapper {
    @apply opacity-100;
  }
</style>
