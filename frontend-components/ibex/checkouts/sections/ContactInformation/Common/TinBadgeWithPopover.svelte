<script lang="ts">
  import TinPopover from 'Components/ibex/checkouts/sections/ContactInformation/Common/TinBadge/TinPopover.svelte';
  import TinModal from 'Components/ibex/checkouts/sections/ContactInformation/Common/TinBadge/TinModal.svelte';
  import ShieldStar from 'Components/Common/icons/ShieldStar.svelte';

  export let collectingTin: boolean;
  export let nationalId: string;
  export let addPadding: boolean = true;

  let open = false;

  const trigger: 'click' | 'hover' = 'click';
</script>

<div data-testid="tin-badge-with-popover">
  <TinPopover {trigger} on:click={() => (open = true)}>
    <!-- Setting triggeredBy does not work on embeddable web component
      so making it work with closest sibling by passing the div as slot element -->
    <div
      class="tin-badge-with-popover-container"
      class:add-padding={addPadding}
    >
      <span class="tin-badge-icon"><ShieldStar /></span>
      <span class="info-text">Your information is safe.</span>
      <span class="learn-more-link">Why and how we collect it?</span>
    </div>
  </TinPopover>
  <TinModal bind:open {collectingTin} {nationalId} />
</div>

<style lang="postcss">
  .tin-badge-with-popover-container {
    font-family: 'Inter';
    font-style: normal;
    font-weight: 500;
    font-size: 14px;
    color: var(--palettes-neutral-575, #667085);
    display: flex;
    align-items: center;
    gap: 0.2rem;
    flex-wrap: wrap;

    &.add-padding {
      padding: 0.8rem 0;
    }
  }

  .tin-badge-icon {
    display: flex;
    align-items: center;
    font-size: 16px;
  }

  .tin-badge-icon :global(svg) {
    width: 16px;
    height: 17px;
  }

  .info-text {
    white-space: nowrap;
  }

  .learn-more-link {
    font-weight: 600;
    color: var(--primary);
    white-space: nowrap;
    cursor: pointer;
  }
</style>
