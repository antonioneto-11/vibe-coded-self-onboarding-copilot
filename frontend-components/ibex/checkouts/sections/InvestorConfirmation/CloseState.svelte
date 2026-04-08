<script lang="ts">
  import {mappedSections, SectionsId} from 'Store/ibex/checkouts/sectionsStore';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import SlideWrapper from 'Components/Common/Transitions/SlideWrapper.svelte';
  import SummaryCard from 'Components/ibex/checkouts/SectionsV2/Common/SummaryCard.svelte';
  import {dealExperiments} from 'Store/InvestorFlowStore';
  import {deal} from 'Store/ibex/checkouts/investorCheckoutStore';

  export let openSection: Function;

  let confirmationCompleted: boolean;

  $: confirmationCompleted =
    $mappedSections[SectionsId.STAGE_INVESTOR_CONFIRMATION]?.finished;

  $: showNewSummary =
    $dealExperiments?.displaySteppedNavigation &&
    $deal?.feature_flags?.investor_conversion_new_summary_cards;
</script>

{#if confirmationCompleted}
  <SlideWrapper>
    <div
      class:accredited-container={!showNewSummary}
      data-testId="completed-container"
      use:accessibilityClick={() => openSection()}
    >
      {#if showNewSummary}
        <SummaryCard text="Investor status" />
      {:else}
        <span class="container-text">Investor status</span>
        <div class="complete-badge">Completed</div>
      {/if}
    </div>
  </SlideWrapper>
{/if}

<style lang="postcss">
  .accredited-container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 1rem;
    padding-bottom: 1rem;
    & .container-text {
      font-weight: 500;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: var(
        --dm-text-secondary-color,
        var(--palettes-neutral-575, #667085)
      );
    }
    & .complete-badge {
      display: flex;
      flex-direction: row;
      justify-content: center;
      align-items: center;
      padding: 0.125rem 0.5rem;
      background: var(--palettes-success-50, #ecfdf3);
      border-radius: 0.25rem;
      font-weight: 500;
      font-size: 0.75rem;
      line-height: 1.125rem;
      text-align: center;
      color: var(--palettes-success-500, #027a48);
    }
  }
</style>
