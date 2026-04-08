<script lang="ts">
  import Flatpickr from 'svelte-flatpickr';

  import 'flatpickr/dist/flatpickr.css';

  import {ValidationMessage} from '@felte/reporter-svelte';
  import CalendarIcon from 'Components/Common/icons/CalendarIcon.svelte';

  export let name: string;
  export let id: string = name;
  export let placeholder: string = 'mm/dd/yyyy --:-- AM';
  export let disabled: boolean = false;
  export let options = {};
  export let value: Date | null | Date[] = null;
  export let formattedValue: string = '';

  // More info here: https://github.com/sveltejs/language-tools/issues/1026
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const noTypeCheck = (x: any) => x;
</script>

<div class="datepicker-child-wrapper">
  <div class="input-container">
    <div class="icon-container">
      <CalendarIcon />
    </div>
    <Flatpickr
      bind:value
      bind:formattedValue
      {options}
      {placeholder}
      {disabled}
      bind:name
      bind:id
      class="flatpickr-input-element"
      {...noTypeCheck({
        'data-testid': `flatpickr-${name}`,
      })}
    />
  </div>

  <ValidationMessage for={name} let:messages={message}>
    {#if message && message.length > 0}
      <div class="error-message" data-testid="error-message-{id}">
        {Array.isArray(message) ? message[0] : message}
      </div>
    {/if}
  </ValidationMessage>
</div>

<style lang="postcss">
  .datepicker-child-wrapper {
    width: 100%;
  }

  .input-container {
    display: flex;
    align-items: stretch;
    width: 100%;
  }

  .icon-container {
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--Gray-300, #d0d5dd);
    border-right: none;
    border-radius: 0.25rem 0 0 0.25rem;
    background: var(--Base-White, #fff);
    padding: 0.5rem 0.75rem;
    color: var(--Gray-500, #667085);
  }

  .error-message {
    color: #cc5c33;
    margin-top: 0.25rem;
    font-size: 0.75rem;
    width: 100%;
    padding-left: 0.25rem;
  }

  :global(.flatpickr-input-element) {
    flex-grow: 1;
    border-left: none !important;
    border-radius: 0 0.25rem 0.25rem 0 !important;
    min-width: 100px;
    text-align: center;
    padding: 7px;
    border-color: var(--Gray-300, #d0d5dd) !important;
  }

  :global(.custom-flatpickr-for-consumable-codes) {
    position: fixed;
    border-radius: 1rem;
    background: #fff;
    box-shadow:
      0px 4px 6px -1px rgba(0, 0, 0, 0.1),
      0px 2px 4px -2px rgba(0, 0, 0, 0.1);
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  :global(.custom-flatpickr-for-consumable-codes .flatpickr-innerContainer) {
    margin-bottom: 0.5rem;
    padding-top: 0.5rem;
  }
  :global(.custom-flatpickr-for-consumable-codes .flatpickr-months) {
    margin-bottom: 0.25rem;
    padding-top: 0.5rem;
  }
  :global(.custom-flatpickr-for-consumable-codes .flatpickr-day.selected),
  :global(
    .custom-flatpickr-for-consumable-codes .flatpickr-day.today.selected
  ) {
    background-color: #00857c !important;
    color: #ffffff !important;
    border: none !important;
  }

  .icon-container {
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid var(--Gray-300, #d0d5dd);
    border-right: none;
    border-radius: 0.25rem 0 0 0.25rem;
    background: var(--Base-White, #fff);
    padding: 0.5rem 0.75rem;
    color: var(--Gray-500, #667085);
  }

  :global(.flatpickr-input-element) {
    flex-grow: 1;
    border-left: none !important;
    border-top: 1px solid var(--Gray-300, #d0d5dd);
    border-right: 1px solid var(--Gray-300, #d0d5dd);
    border-bottom: 1px solid var(--Gray-300, #d0d5dd);
    border-radius: 0 0.25rem 0.25rem 0 !important;
    padding: 0.5rem 0.75rem;
    background-color: var(--Base-White, #fff);
    color: var(--Gray-500, #667085);
    font-family: Inter;
    font-size: 0.875rem;
    font-style: normal;
    font-weight: 500;
    line-height: 1.25rem;
    min-width: 100px;
    text-align: left;

    &:focus {
      outline: none;
      border-top-color: var(--Gray-300, #d0d5dd);
      border-right-color: var(--Gray-300, #d0d5dd);
      border-bottom-color: var(--Gray-300, #d0d5dd);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.2);
    }
  }
</style>
