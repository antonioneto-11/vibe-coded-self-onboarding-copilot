<script lang="ts">
  export let tooltipText = '';
  export let error: boolean = false;
  export let isFocused: boolean = false;
  export let position: string = 'down';

  const positionClass = `custom-tooltip custom-tooltip--${position}`;
</script>

<span
  class={positionClass}
  class:focus={isFocused && error}
  data-tooltip={tooltipText}
  data-testid="tooltip-box"
>
  <slot />
</span>

<style lang="postcss">
  .custom-tooltip {
    cursor: pointer;
    display: inline-block;
    line-height: 1;
    position: relative;

    &:before {
      border-style: solid;
      border-width: 0.375rem;
      content: '';
      opacity: 0;
      position: absolute;
      transition: opacity 0.2s;
      visibility: hidden;
    }

    &:after {
      background-color: #262626;
      border-radius: 0.25rem;
      color: #fff;
      font-size: 0.875rem;
      font-weight: normal;
      line-height: 1.15rem;
      opacity: 0;
      padding: 0.5rem;
      position: absolute;
      text-align: center;
      text-transform: none;
      transition: opacity 0.2s;
      visibility: hidden;
      z-index: 100;
      content: attr(data-tooltip);
      width: 12.5rem;
    }
  }

  .custom-tooltip--top {
    /* arrow */
    &:before {
      border-color: #262626 transparent transparent transparent;
      top: 0;
      left: 50%;
      margin-left: -0.375rem;
    }

    &:after {
      bottom: 100%;
      left: 50%;
      transform: translate(-50%);
    }
  }

  .custom-tooltip--bottom {
    /* arrow */
    &:before {
      border-color: transparent transparent #262626 transparent;
      bottom: 0;
      left: 50%;
      margin-left: -0.375rem;
    }

    &:after {
      top: 100%;
      left: 50%;
      transform: translate(-50%);
    }
  }

  .custom-tooltip--left {
    /* arrow */
    &:before {
      border-color: transparent transparent transparent #262626;
      top: 0.375rem;
      right: calc(110% - 0.375rem);
      margin-top: -0.375rem;
    }

    &:after {
      top: -0.375rem;
      right: calc(110% + 0.375rem);
    }
  }

  .custom-tooltip--right {
    /* arrow */
    &:before {
      border-color: transparent #262626 transparent transparent;
      top: 0.375rem;
      left: calc(110% - 0.375rem);
      margin-top: -0.375rem;
    }

    &:after {
      top: -0.55rem;
      left: calc(110% + 0.375rem);
    }
  }

  .focus:before,
  .focus:after {
    visibility: visible;
    opacity: 1;
  }

  @media (max-width: 768px) {
    .custom-tooltip--right {
      &:before {
        border-color: #262626 transparent transparent transparent;
        top: 0;
        left: calc(110% - 0.87rem);
        right: unset;
      }

      &:after {
        top: unset;
        bottom: 130%;
        left: unset;
        right: calc(110% + -1.625rem);
      }
    }
  }
</style>
