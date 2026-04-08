<script lang="ts">
  import CustomTooltip from 'Components/Common/CustomTooltip.svelte';
  import InfoCircle from 'Components/Common/icons/InfoCircle.svelte';
  import {ValidationMessage} from '@felte/reporter-svelte';

  export let name: string = '';
  export let title: string = '';
  export let label: string = '';
</script>

<div class="label-container">
  <div class="label-info">
    <div class="title-container">
      <label for={name}>{title}</label>
      <CustomTooltip>
        <InfoCircle slot="source" />
        <p class="info-text" slot="htmlMarkup" data-testid="tooltip-text">
          <slot name="tooltipText" />
        </p>
      </CustomTooltip>
    </div>
    <div class="subtitle">
      <slot name="subtitle" />
    </div>
  </div>
</div>
<div class="input-wrapper">
  <div class="input-container inner-label-input">
    <div class="inner-label">{label}</div>
    <slot name="input" />
  </div>
  <ValidationMessage for={name} let:messages={message}>
    {#if message}
      <p class="validation-message" data-testid="validation-message">
        {message}
      </p>
    {/if}
  </ValidationMessage>
</div>

<style lang="scss">
  .input-container {
    width: 100%;

    @media screen and (min-width: 768px) {
      max-width: 20.25rem;
    }
  }

  .label-container {
    display: flex;
    align-items: center;
  }

  .label-info {
    & .subtitle {
      font-size: 14px;
      line-height: 20px;
      color: #667085;
    }
  }

  .title-container {
    display: flex;
    align-items: center;

    & label {
      font-size: 0.875rem;
      font-weight: 500;
      line-height: 1.25rem;
    }

    & :global(.custom-tooltip) {
      margin-left: 0.25rem;
    }
  }

  .input-wrapper {
    display: flex;
    flex-direction: column;
    min-width: 100%;

    & :global(input:disabled) {
      background-color: #e9ecef;
    }

    @media screen and (min-width: 768px) {
      min-width: 20.25rem;
    }
  }

  .validation-message {
    color: #cc5c33;
    margin-top: 0.25rem;
    width: 100%;
    padding-top: 0.5rem;
    padding-bottom: 0.5rem;
    font-size: 0.85rem;
    font-weight: 400;
    line-height: 1.2rem;
    word-wrap: break-word;
  }

  .inner-label-input {
    display: flex;
    align-items: center;

    & :global(.newLayout input) {
      border-radius: 0 0.25rem 0.25rem 0;
    }

    & :global(.form-group) {
      flex-basis: 100%;
    }
  }

  .inner-label {
    color: #667085;
    border-radius: 0.25rem 0 0 0.25rem;
    padding: 9px 12px;
    border: 0.065rem solid #d0d5dd;
    border-right: none;
  }

  .info-text {
    font-size: 0.75rem;
    font-weight: 400rem;
    color: #ffffff;
  }
</style>
