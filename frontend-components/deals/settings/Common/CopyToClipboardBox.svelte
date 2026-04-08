<script lang="ts">
  import CopyClipBoard from 'Components/Common/CopyClipBoard.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import {getElementById} from 'Utility/document';

  export let label = '';
  export let subText = '';
  export let name = '';
  export let value = '';
  export let placeholder = '';
  let tooltipText = 'Click to copy';

  const copyToClipboard = () => {
    const app = new CopyClipBoard({
      target: getElementById('clipboard'),
      props: {value},
    });
    app.$destroy();
    tooltipText = 'Copied';
  };
</script>

<div class="mb-4" data-testid="copy-to-clipboard-box">
  <div class="d-flex flex-row justify-content-between pt-4">
    <div class="d-flex flex-column">
      <label for="codebox">{label}</label>
      <p>{subText}</p>
    </div>
    <slot name="additional-section" />
  </div>
  <div class="input-group mb-2">
    <textarea
      class="form-control text-muted codebox"
      id="codebox"
      data-testid="{name}-code-tag"
      {placeholder}
      bind:value
      disabled
    />
    <!-- svelte-ignore a11y-click-events-have-key-events -->
    <div
      class="input-group-append"
      on:click={copyToClipboard}
      role="button"
      on:keydown={copyToClipboard}
      tabindex="0"
    >
      <span class="input-group-text no-borders">
        <Tooltip {tooltipText}>
          <i class="icon fas fa-copy" data-testid="copy-icon" />
        </Tooltip>
      </span>
    </div>
  </div>
  <div id="clipboard" />
</div>

<style>
  .codebox {
    height: 100%;
    font-size: 0.9rem;
    padding: 0.5rem;
    min-height: 2.5rem;
  }
</style>
