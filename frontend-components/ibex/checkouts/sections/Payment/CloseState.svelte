<script lang="ts">
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import SummaryCard from 'Components/ibex/checkouts/SectionsV2/Common/SummaryCard.svelte';
  import {deal, investor} from 'Store/ibex/checkouts/investorCheckoutStore';
  import {mappedSections, SectionsId} from 'Store/ibex/checkouts/sectionsStore';
  import {dealExperiments} from 'Store/InvestorFlowStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';

  export let openSection: Function;

  const completed: boolean =
    $mappedSections[SectionsId.STAGE_PAYMENT]?.finished;

  $: showNewSummary =
    $dealExperiments?.displaySteppedNavigation &&
    $deal?.feature_flags?.investor_conversion_new_summary_cards;
</script>

{#if completed}
  <SlideWrapper>
    <div
      class:py-3={!showNewSummary}
      data-testId="payment-completed-container"
      use:accessibilityClick={() => openSection()}
    >
      {#if $investor.is_funded}
        {#if showNewSummary}
          <SummaryCard text="Status" />
        {:else}
          <p class="closed-state" data-testid="funded-message">
            Funding for this investment has already been completed
          </p>
        {/if}
      {/if}
    </div>
  </SlideWrapper>
{/if}

<style lang="postcss">
  .closed-state {
    color: #667085;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 600;
    line-height: 1.25rem;
  }
</style>
