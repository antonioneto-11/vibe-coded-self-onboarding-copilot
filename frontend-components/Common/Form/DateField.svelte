<!--
  @component DateField.svelte
  @deprecated Use DateInput.svelte from application/app/frontend/Catalyst/components/DateInput/DateInput.svelte
  @todo Remove this component after a/b test is complete.
-->

<script lang="ts">
  import IMask from 'imask';
  import MaskedInputFormManager from 'Components/Common/FormManager/MaskedInput.svelte';
  import errorsStore from 'Store/FormValidationStore';
  import {daysInMonth} from 'Utility/commons/validateLegalAge';
  import {dateMaskPlaceholder} from 'Utility/commons/dateField';

  export let name: string = 'date';
  export let value: string = '';
  export let label: string = '';
  export let disabled: boolean = false;
  export let autocomplete: string = 'on';

  $: [year, month] = value?.split('-') ?? [];
  $: maxDay = daysInMonth(month, year);

  $: dateMaskOption = {
    mask: dateMaskPlaceholder,
    lazy: false,
    overwrite: false,
    autofix: true,
    blocks: {
      YYYY: {
        placeholderChar: 'Y',
        mask: IMask.MaskedRange,
        from: 1900,
        to: 2099,
      },
      MM: {
        placeholderChar: 'M',
        mask: IMask.MaskedRange,
        from: 1,
        to: 12,
      },
      DD: {
        placeholderChar: 'D',
        mask: IMask.MaskedRange,
        from: 1,
        to: maxDay || 31,
      },
    },
  };
</script>

<div class="main-container" data-testid="date-new-field">
  <div class="date-container">
    <MaskedInputFormManager
      type="text"
      iMaskOptions={dateMaskOption}
      containerClass="form-group input-group dob-center"
      class="form-control"
      labelClass="input-group-prepend input-group-text"
      {name}
      placeholder={dateMaskPlaceholder}
      on:input
      on:blur
      bind:value
      newLayout={true}
      {label}
      {disabled}
      {autocomplete}
    />
  </div>
</div>
{#if $errorsStore?.[name]?.fullErrorMessage}
  <div class="error-message" data-testid="error-message-dob">
    {$errorsStore?.[name]?.fullErrorMessage}
  </div>
{/if}

<style lang="scss">
  .error-message {
    width: 100%;
    margin-top: 0.25rem;
    font-size: 80%;
    color: #cc5c33;
  }
  .date-container {
    width: 100%;

    & :global(.dob-center) {
      & :global(.invalid-feedback) {
        display: none;
      }
    }

    & :global(input) {
      box-sizing: border-box;
      background: #ffffff;
      border: 1px solid #d0d5dd;
      box-shadow: none;
      border-radius: 0px 4px 4px 0px;
      text-align: center;
      color: #667085;
      letter-spacing: 0.15rem;
    }

    & :global(.newLayout input:focus) {
      box-shadow: none;
    }

    & :global(.main-container) {
      width: 100%;

      & :global(.cross) {
        margin-left: 98%;
        margin-top: 0.4rem;
      }
    }

    & :global(.input-container) {
      display: table;
      width: 100%;
    }

    & :global(.field-danger) {
      border-color: red;
    }

    & :global(.newLayout label) {
      font-weight: normal;
    }

    & :global(.input-group) {
      & :global(input) {
        height: 2.75rem;
        border-radius: 0 0.25rem 0.25rem 0;
      }

      & :global(.input-group-prepend) {
        border: 1px solid #d9d9d9;
        font-size: 1rem;
        border-radius: 0.25rem 0 0 0.25rem;
        background: #ffffff;
      }
    }
  }
</style>
