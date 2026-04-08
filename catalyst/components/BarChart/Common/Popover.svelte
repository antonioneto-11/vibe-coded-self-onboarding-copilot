<script lang="ts">
  import {createEventDispatcher} from 'svelte';
  import Button from 'Catalyst/components/BarChart/Horizontal/Components/Button.svelte';
  import {popOver} from './';

  export let event: CustomEvent = null;
  export let offset: number = -15;
  export let format: Function = (v: number): string | number => v;
  export let hideValue: boolean = false;

  const detail = event?.detail;
  const isFocus = detail?.e?.type === 'focus';

  const dispatch = createEventDispatcher();

  const dispatchAction = action => () => {
    dispatch('action', action);
  };
</script>

{#if detail?.e && !isFocus}
  <div
    class="popover-container"
    data-testid="popover-container"
    on:mouseenter
    on:mouseleave
    role="tooltip"
    style="
      top: {detail.e.layerY + offset}px;
      left: {detail.e.layerX}px;
      color: {popOver.box.color};
      box-shadow: {popOver.box.shadow};
      border-radius: {popOver.box.radius};
      background-color: {popOver.box.bg};
      font: {popOver.box.typography};
      border: {popOver.box.border};
      transform: {popOver.box.transform};
    "
  >
    <div
      class="popover-title"
      data-testid="popover-title"
      style="
        background-color: {popOver.title.bg};
        font-weight: {popOver.value.fw};
        gap: {popOver.title.gap};
        border-radius: {popOver.title.border};
        padding: {popOver.title.padding};
      "
    >
      {detail?.props?.label}
    </div>
    {#if !hideValue}
      <div
        class="popover-value"
        data-testid="popover-value"
        style="
          font-weight: {popOver.value.fw};
          margin: {popOver.value.margin};
        "
      >
        {format(detail?.props?.value)}
      </div>
    {/if}
    <div
      class="popover-description"
      data-testid="popover-description"
      style="
      font: {popOver.description.typography};
      margin: {popOver.description.margin};
      "
    >
      {detail?.props?.description}
    </div>
    {#if detail.props?.action?.enabled}
      <div
        class="action-wrapper"
        data-testid="action-wrapper"
        on:click={dispatchAction(detail.props.action)}
        on:keydown={dispatchAction(detail.props.action)}
        tabindex="0"
        role="button"
      >
        <Button label={detail.props.action?.label} />
      </div>
    {/if}
    <div
      class="popover-arrow"
      style={popOver.box.arrow.style}
      data-testid="popover-arrow"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="7"
        viewBox="0 0 14 7"
        fill="none"
      >
        <path
          d="M7 6.29289L1.20711 0.5H12.7929L7 6.29289Z"
          fill={popOver.box.arrow.bg}
          stroke={popOver.box.arrow.color}
        />
        <path d="M1.5 0H12.5L11.5 1H2.5L1.5 0Z" fill={popOver.box.arrow.bg} />
      </svg>
    </div>
  </div>
{/if}

<style>
  .popover-container {
    position: absolute;
    width: 14rem;
    z-index: 9;
    opacity: 1;
  }

  .action-wrapper {
    display: flex;
    justify-content: center;
    align-items: center;
    margin-bottom: 1rem;
  }
</style>
