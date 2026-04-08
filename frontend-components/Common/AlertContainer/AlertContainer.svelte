<script lang="ts">
  import WarningIcon from 'Components/Common/icons/AlertTriangleIcon.svelte';
  import Arrow from 'Components/Common/icons/NextArrow.svelte';

  export let type: string = 'warning';
  export let clickable: boolean = false;
  export let link: string = '';

  const redirectOnClick = (): void => {
    if (clickable && link) window.location.href = link;
  };
</script>

<div
  class="alert-container"
  class:clickable
  on:click={() => redirectOnClick()}
  on:keydown={() => redirectOnClick()}
  role="button"
  tabindex="0"
>
  <div data-testid="alert-container-box" class="alert-container-box {type}">
    <slot name="icon">
      <WarningIcon />
    </slot>
    <slot name="message">
      <div>Default message</div>
    </slot>
    {#if clickable}
      <slot name="link">
        <div class="arrow">
          <Arrow />
        </div>
      </slot>
    {/if}
  </div>
</div>

<style lang="postcss">
  .alert-container-box {
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    flex: 1;
    padding: 1rem;
    gap: 0.75rem;
    border-radius: 4px;
    align-items: center;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;

    @media (min-width: 767px) {
      justify-content: center;
    }

    &:global svg path {
      width: 1.5rem;
      height: 1.5rem;
      stroke: #dc6803;
    }

    &:global svg {
      flex-basis: 2rem;
    }
  }

  .warning {
    color: #b54708;
    border: 1px solid #fec84b;
    background: #fffcf5;
  }

  .error {
    color: #b42318;
    border: 1px solid #fda29b;
    background: #fffbfa;
  }

  .clickable {
    cursor: pointer;
  }

  .aler-container {
    display: flex;
    justify-items: center;
    justify-content: center;
    margin-bottom: 2rem;
    padding-top: 1rem;
  }
</style>
