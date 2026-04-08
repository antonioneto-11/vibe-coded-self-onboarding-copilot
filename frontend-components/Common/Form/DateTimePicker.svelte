<script lang="ts">
  // explicitly import the svelte file to solve resolver issues when running jest
  import Flatpickr from 'svelte-flatpickr';
  import CalendarIcon from 'Components/Common/icons/CalendarIcon.svelte';
  import type {BaseOptions} from 'flatpickr/dist/types/options';
  import type {HookProps} from 'svelte-flatpickr';
  import {ValidationMessage} from '@felte/reporter-svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  const DEFAULT_OPTIONS = {
    dateFormat: 'M d, Y - h:i K (E\\ST)',
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onReady: (_a: any, _b: any, {input}: any) => {
      input.onkeydown = function (e: KeyboardEvent) {
        if (['Delete', 'Escape'].includes(e.code)) {
          this._flatpickr.clear();
        }
      };
    },
  };

  export let options: Partial<BaseOptions> = DEFAULT_OPTIONS;

  export let handleDateChange: (
    event: CustomEvent<HookProps>
  ) => void = () => {};
  export let value: string = '';
  export let formattedValue: string = '';
  export let name: string = '';
  export let id: string = '';
  export let disabled: boolean = false;

  const currentYear = new Date().getFullYear();
  export let placeholder = `Month, Date, Year, Time: Dec 31, ${currentYear} - 3 PM (ET)`;

  // More info here: https://github.com/sveltejs/language-tools/issues/1026
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const noTypeCheck = (x: any) => x;
</script>

<div class="input-container" {...$$restProps} class:new-style={$newStyleStore}>
  <div class="icon-container" class:new-style={$newStyleStore}>
    <CalendarIcon />
  </div>
  <Flatpickr
    {placeholder}
    options={{...DEFAULT_OPTIONS, ...options}}
    {disabled}
    bind:name
    bind:id
    bind:value
    bind:formattedValue
    on:change={handleDateChange}
    {...noTypeCheck({
      'data-testid': `flatpickr-${name}`,
    })}
  />
</div>

<ValidationMessage for={name} let:messages={message}>
  {#if message}
    <div class="error-message" data-testid="error-message-{id}">
      {message}
    </div>
  {/if}
</ValidationMessage>

<style>
  .input-container {
    box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
    display: flex;
    margin-top: 12px;
    width: 100%;

    & > :global(input) {
      border: 1px solid #d0d5dd;
      border-radius: 0 4px 4px 0;
      color: #101828;
      font-size: 0.875rem; /* 14px */
      font-weight: 500;
      line-height: 1.4285714; /* 20 / 14 */
      padding: 7px;
      text-align: center;
      width: 100%;

      &::placeholder {
        color: #101828 !important;
        opacity: 0.8;
      }

      &:focus {
        border-color: #2e9990;
        box-shadow:
          inset 0 1px 0 rgb(255 255 255 / 15%),
          0 1px 1px rgb(0 0 0 / 8%),
          0 0 0 0.2rem rgb(73 177 170 / 50%);
        outline: none;
      }
    }

    &.new-style {
      box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
      margin-top: 0;

      & > :global(input) {
        background: #ffffff;
        border: 1px solid var(--Gray-300, #d0d5dd);
        border-left: 0;
        border-radius: 0 4px 4px 0;
        color: #667085;
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.42857;
        padding: 0.625rem 1rem;
        text-align: left;
      }
    }
  }

  .icon-container {
    align-items: center;
    border-radius: 4px 0 0 4px;
    border: 1px solid #d0d5dd;
    border-right: 0;
    display: flex;
    justify-content: center;
    padding: 7px;

    &.new-style {
      padding: 0.625rem 1rem;
      padding-right: 0.5rem;
    }
  }

  .error-message {
    color: #cc5c33;
    margin-top: 0.25rem;
    font-size: 80%;
    width: 100%;
  }

  :global(.numInput.flatpickr-hour),
  :global(.numInput.flatpickr-minute) {
    pointer-events: none;
  }
</style>
