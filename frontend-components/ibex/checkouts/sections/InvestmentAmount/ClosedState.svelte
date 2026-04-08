<script lang="ts">
  import {SectionsId, mappedSections} from 'Store/ibex/checkouts/sectionsStore';
  import {investor, deal} from 'Store/ibex/checkouts/investorCheckoutStore';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import Label from 'Components/IncentivePlan/Label.svelte';
  import Quantity from './Quantity.svelte';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {dollarMask} from 'Utility/formatters/mask';
  import Summary from 'Components/ibex/checkouts/SectionsV2/InvestmentAmount/Summary.svelte';
  import {dealExperiments} from 'Store/InvestorFlowStore';

  export let openSection: Function;
  export let idSection: string;
  export let hideUnitConverter: boolean = false;

  let completed: boolean;

  $: showNewSummary =
    $dealExperiments?.displaySteppedNavigation &&
    $deal?.feature_flags?.investor_conversion_new_summary_cards;
  $: completed = $mappedSections[SectionsId.STAGE_INVESTMENT_AMOUNT]?.finished;
  $: fundedInvestor =
    ($investor?.is_funded ||
      $investor?.enough_total_funds_plus_pending_to_be_funded) &&
    !$deal.free_shares_deal;
</script>

{#if completed}
  <SlideWrapper>
    <div
      class="closed-state"
      class:pt-3={!showNewSummary}
      data-testid="{idSection}-closed-state"
      use:accessibilityClick={() => openSection()}
    >
      {#if showNewSummary}
        <Summary {hideUnitConverter} />
      {:else}
        {#if !$deal.free_shares_deal}
          <div class="row mb-1">
            <div class="col-6">Amount</div>
            <div class="col-6 text-right" data-testid="dollar-mask">
              {dollarMask($investor?.investment_amount, $deal?.currency_symbol)}
            </div>
          </div>
        {/if}
        {#if !hideUnitConverter}
          <div class="row mt-1">
            <div class="col-6">Quantity</div>
            <div class="col-6 text-right">
              <Quantity investor={$investor} deal={$deal} />
            </div>
          </div>
        {/if}
      {/if}
      {#if !$deal.free_shares_deal && !$deal.time_deal && !$deal.loyalty_deal}
        <Label investorId={$investor.id} dealId={$deal.id} />
      {/if}

      {#if $investor.allocated_amount && !$deal.free_shares_deal}
        <div class="allocated-amount-set-notification">
          <span data-testid="allocated-amount-set-notification"
            >Investment amount has been allocated by the Issuer and cannot be
            modified.</span
          >
        </div>
      {/if}

      {#if fundedInvestor}
        <div class="funded-investor-notification">
          <span data-testid="funded-investor-notification"
            >Total investment amount has been funded and cannot be modified.</span
          >
        </div>
      {/if}
    </div>
  </SlideWrapper>
{/if}

<style lang="postcss">
  .closed-state {
    color: var(--dm-text-secondary-color, var(--palettes-neutral-575, #667085));
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.25rem;
    & .text-right {
      font-weight: 600;
    }
  }

  .allocated-amount-set-notification,
  .funded-investor-notification {
    position: relative;
    color: var(--palettes-neutral-200, #c2c2c2);
    top: 0.15rem;
    font-size: 0.75rem;
    line-height: 1rem;
    padding: 0.3rem 0;
  }
</style>
