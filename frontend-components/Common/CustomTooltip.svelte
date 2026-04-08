<script lang="ts">
  import {windowInnerWidth} from 'Store/windowInnerWidth';
  import {tick} from 'svelte';

  export let position: 'bottom' | 'right' | 'top' | 'left' = 'top';
  export let lightTheme: boolean = false;
  export let size: 'small' | 'medium' | 'large' = 'medium';

  export let tooltipTextStyle: string = '';

  let tooltipMarkup: HTMLElement;

  const PADDING_FROM_EDGE = 10;

  const checkOverflow = async () => {
    if (!tooltipMarkup) return;

    tooltipMarkup.style.maxWidth = '';
    tooltipMarkup.style.minWidth = '';

    await tick();

    let rect = tooltipMarkup.getBoundingClientRect();
    const currentPosition = position;

    let positionAdjusted = false;
    if (
      rect.right > $windowInnerWidth - PADDING_FROM_EDGE &&
      currentPosition !== 'left'
    ) {
      position = 'left';
      positionAdjusted = true;
    } else if (rect.left < PADDING_FROM_EDGE && currentPosition !== 'right') {
      position = 'right';
      positionAdjusted = true;
    }

    if (positionAdjusted) {
      await tick();
      rect = tooltipMarkup.getBoundingClientRect();
    }

    let calculatedAvailableWidth;

    if (rect.right > $windowInnerWidth - PADDING_FROM_EDGE) {
      calculatedAvailableWidth =
        $windowInnerWidth - rect.left - PADDING_FROM_EDGE;
    } else if (rect.left < PADDING_FROM_EDGE) {
      calculatedAvailableWidth = rect.right - PADDING_FROM_EDGE;
    }

    if (calculatedAvailableWidth !== undefined) {
      const newMaxWidth = Math.max(0, calculatedAvailableWidth);
      tooltipMarkup.style.maxWidth = `${newMaxWidth}px`;
      tooltipMarkup.style.minWidth = '0px';
    }
  };
</script>

<div
  class="custom-tooltip"
  class:light={lightTheme}
  data-testId="custom-tooltip"
  role="tooltip"
  on:mouseover={checkOverflow}
  on:focus={checkOverflow}
>
  <slot name="source" />

  <span
    bind:this={tooltipMarkup}
    class="tooltip-markup x-{size}"
    style={tooltipTextStyle}
    data-tooltip-position={position}
  >
    <slot name="htmlMarkup" />
  </span>
</div>

<style lang="postcss">
  .custom-tooltip {
    position: relative;
    display: inline-block;
    align-self: center;
    cursor: pointer;

    &:hover .tooltip-markup {
      visibility: visible;
      display: block;
      opacity: 1;

      &::after {
        content: '';
        position: absolute;
        border: 5px solid transparent;
      }

      &[data-tooltip-position='top'] {
        bottom: calc(100% + 0.25rem);
        right: 50%;
        transform: translateX(50%);

        &::after {
          top: 100%;
          right: 50%;
          transform: translateX(50%);
          border-top: 5px solid #262626;
        }
      }

      &[data-tooltip-position='right'] {
        top: 50%;
        left: calc(100% + 0.25rem);
        transform: translateY(-50%);

        &::after {
          right: 100%;
          top: 50%;
          transform: translateY(-50%);
          border-right: 5px solid #262626;
        }
      }

      &[data-tooltip-position='bottom'] {
        top: calc(100% + 0.25rem);

        right: 50%;
        transform: translateX(50%);

        &::after {
          bottom: 100%;
          right: 50%;
          transform: translateX(50%);
          border-bottom: 5px solid #262626;
        }
      }

      &[data-tooltip-position='left'] {
        top: 50%;
        right: calc(100% + 0.25rem);
        transform: translateY(-50%);

        &::after {
          left: 100%;
          top: 50%;
          transform: translateY(-50%);
          border-left: 5px solid #262626;
        }
      }
    }

    &.light {
      & .tooltip-markup {
        background-color: #fff;
        color: #344054;
        box-shadow:
          0px 4px 6px -2px rgba(16, 24, 40, 0.1),
          0px 12px 16px -4px rgba(16, 24, 40, 0.1);
        padding: 0.5rem 12px;
      }

      & .tooltip-markup::after {
        content: none;
      }
    }
  }

  .tooltip-markup {
    display: none;
    position: absolute;
    padding: 0.5rem;
    width: fit-content;
    opacity: 0;
    -webkit-border-radius: 0.25rem;
    -moz-border-radius: 0.25rem;
    border-radius: 0.25rem;
    background-color: #262626;
    color: #fff;
    font-size: 0.875rem;
    transition: 0.2s ease-out;
    z-index: 100;

    &.x-large {
      max-width: 50vw;
      min-width: 12.5rem;
    }

    &.x-medium {
      max-width: 25vw;
      min-width: 10rem;
    }

    &.x-small {
      width: fit-content;
      min-width: unset;
      max-width: 90vw;
    }
  }
</style>
