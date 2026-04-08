<script lang="ts">
  import {moneyFormat} from 'Utility/deals/progress/progressKinds';
  import type {SummaryItem} from 'Utility/deals/progress/summary';
  import Popover from 'Catalyst/components/BarChart/Common/Popover.svelte';
  import {usePopover} from 'Utility/deals/progress/popover';
  import CircleInfo from 'Components/Common/icons/CircleInfo.svelte';

  export let item: SummaryItem;
  const {highlighted, label, value} = item;
  const regular = !highlighted;

  const popover = usePopover();

  const openLink = link => () => {
    window.open(link, '_blank');
  };

  const onAction = (e: CustomEvent) => {
    e.detail.onClick();
  };

  const forwardMouseEnter = e => {
    if (e.layerX !== 0 && e.layerY !== 0 && item.description) {
      const action = item.link
        ? {label: item.linkLabel, onClick: openLink(item.link), enabled: true}
        : null;

      popover.handleMouseEnter({
        detail: {
          e,
          props: {
            ...item,
            action,
          },
        },
      } as CustomEvent);
    }
  };
</script>

<div
  class="summary-row"
  data-testid="summary-row"
  on:mouseenter={e => forwardMouseEnter(e)}
  on:mouseleave={popover.handleMouseLeave}
  role="group"
>
  <div
    data-testid="summary-row-label"
    class="base-item"
    class:highlighted
    class:regular
  >
    {label}
    {#if highlighted}
      <CircleInfo />
    {/if}
  </div>
  <div
    data-testid="summary-row-value"
    class="base-item"
    class:highlighted
    class:regular-value={regular}
  >
    {moneyFormat(item.negative ? -value : value)}
  </div>
</div>
{#if $popover}
  <Popover
    event={$popover}
    format={moneyFormat}
    on:mouseenter={popover.clearPopoverTimeout}
    on:mouseleave={popover.handleMouseLeave}
    on:action={onAction}
    hideValue
  />
{/if}

<style lang="scss">
  .base-item {
    color: #4c4c4c;
    font-size: 0.875rem;
    line-height: 1.25rem;

    &.highlighted {
      font-weight: 700;
    }

    &.regular-value {
      font-weight: 400;
    }

    &.regular {
      color: #00857c;
      font-size: 0.75rem;
      font-weight: 500;
    }
  }

  .summary-row {
    display: flex;
    justify-content: space-between;
    align-self: stretch;

    div:last-child {
      width: max-content;
      text-wrap: nowrap;
    }
  }
</style>
