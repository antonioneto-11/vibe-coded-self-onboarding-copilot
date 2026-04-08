<script lang="ts">
  import Copy from 'Components/Common/icons/Copy.svelte';
  import CheckCircle from 'Components/Common/icons/CheckCircle.svelte';
  import Tooltip from 'Components/Engage/Tooltip.svelte';
  import CopyClipBoard from 'Components/Common/CopyClipBoard.svelte';
  import {getElementById} from 'Utility/document';

  export let name: string = '';
  export let label: string = '';
  export let value: string = '';
  export let currency: string = '';
  export let multiline: boolean = false;
  export let removeColor: boolean = false;
  export let removeSpace: boolean = false;

  let tooltipText: string = 'Click to copy';
  let isCopied: boolean = false;

  const copyToClipboard = () => {
    const app = new CopyClipBoard({
      target: getElementById('clipboard'),
      props: {value},
    });
    app.$destroy();
    tooltipText = 'Copied';
    isCopied = true;
  };
</script>

<div class="field-component" class:remove-space={removeSpace}>
  <label class="input-name-label" for={name} data-testid="label-tag">
    {label}
  </label>
  <div class="input-group mb-2 text-field-area">
    {#if name === 'amount'}
      <div class="input-group-append">
        <span class="input-group-text currency-span" data-testid="currency-tag">
          {currency}
        </span>
      </div>
      <input
        class="form-control input-field"
        {name}
        readonly={true}
        {value}
        data-testid="amount-tag"
      />
    {:else if multiline}
      <textarea
        class="form-control no-borders no-resize"
        {name}
        readonly={true}
        rows="4"
        {value}
        data-testid="textarea-tag"
      />
    {:else}
      <input
        class="no-borders form-control"
        class:remove-bg-color={removeColor}
        {name}
        readonly={true}
        {value}
        data-testid="input-tag"
      />
    {/if}
    <div
      class="input-group-append icon-section"
      class:remove-bg-color={removeColor}
      data-testid="copy-icon"
      on:click={copyToClipboard}
      on:keydown={copyToClipboard}
      role="button"
      tabindex="0"
    >
      <span class="input-group-text">
        <Tooltip {tooltipText}>
          {#if isCopied}
            <CheckCircle />
          {:else}
            <Copy />
          {/if}
        </Tooltip>
      </span>
    </div>
  </div>
  <div id="clipboard" />
</div>

<style>
  .field-component {
    padding-top: 0.9rem;
    display: flex;
    flex-direction: column;
    align-items: flex-start;

    &.remove-space {
      padding-top: 0;
    }
  }

  .input-name-label {
    font-weight: 500;
    font-size: 0.9rem;
    line-height: 0.8rem;
    border-left: none;
  }

  .field-component .text-field-area .input-group-append .currency-span {
    border-bottom-left-radius: 0.2rem;
    border-top-left-radius: 0.2rem;
  }

  input {
    border-right: none;

    &.remove-bg-color {
      background-color: #fff;
      color: #667085;
      padding-left: 0.75rem;
      height: 3.25rem;
    }
  }

  .icon-section {
    cursor: pointer;
  }
</style>
