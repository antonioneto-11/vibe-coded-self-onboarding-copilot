<script lang="ts">
  import HorizontalInputLabel from 'Components/Common/Form/HorizontalInputLabel.svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  export let label: string = '';
  export let description: string = '';
  export let value: string = '';

  $: inputId = $$restProps.id || Math.random().toString(36).slice(2); // Cheap way to create a random string.
</script>

<div class="{$newStyleStore ? 'new-field' : 'field'} d-flex">
  <div style="width: 50%;">
    <HorizontalInputLabel {label} {description} />
  </div>
  <slot name="input">
    <div class="input-container" data-testid="container-{inputId}">
      <slot name="leftAddOn" />
      <input
        {...$$restProps}
        id={inputId}
        bind:value
        data-testid="input-{inputId}"
      />
      <slot name="rightAddOn" />
    </div>
  </slot>
</div>

<style lang="postcss">
  .field {
    align-items: flex-start;
    padding-top: 20px;

    & > * + * {
      margin-left: 2rem !important;
    }
  }

  .new-field {
    display: flex;
    flex-direction: row;
  }

  .input-container {
    background: #ffffff;
    border-radius: 4px;
    border: 1px solid #d0d5dd;
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    box-sizing: border-box;
    color: #101828;
    display: flex;
    font-size: 1rem; /* 16px */
    font-weight: 400;
    height: calc(
      10px + 10px + 1.5rem
    ); /* bottom padding + top padding + line height */
    line-height: 1.5; /* 24 / 16 */
    width: 50%;

    & > :global(*) {
      border-radius: 4px;
      border: 1px solid transparent;
      padding: 10px 14px;

      &:focus {
        border-color: #0e9384;
        outline: none;
      }
    }
  }

  input {
    width: 100%;

    &::placeholder {
      color: #101828 !important;
      opacity: 0.8;
    }
  }

  :global(select) {
    appearance: none;
    background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" style="width: 1.5rem; height: 1.5rem;" fill="none" viewBox="0 0 24 24" stroke="%23667085" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>');
    background-position: calc(100% - 0.375rem) center; /* Horizontally center the icon taking into consideration its width + additional right padding */
    background-repeat: no-repeat;
    background-size: 1rem;
    color: #101828;
    line-height: 100%;
    padding-right: calc(
      14px + 0.75rem
    ) !important; /* right padding - half width */
  }
</style>
