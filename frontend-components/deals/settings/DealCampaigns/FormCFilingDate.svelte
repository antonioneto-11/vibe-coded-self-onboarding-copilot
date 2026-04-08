<script lang="ts">
  import {DateTime} from 'luxon';
  import DateTimePicker from 'Components/Common/Form/DateTimePicker.svelte';
  import type {HookProps} from 'svelte-flatpickr';
  import {dateWithZone} from 'Utility/dateWithZone';
  import Label from 'Components/AgreementTab/OfferingOverview/locals/Label.svelte';
  import {
    formCFilingDateStore,
    isFormCFilingDateChanged,
    temporalFormCFilingDateETStore,
  } from 'Store/deals/settings/DealCampaigns/formCFilingDateStore';
  import {
    dateFieldOptions,
    LUXON_FORMAT,
    LUXON_ZONE,
  } from 'Utility/dateTimePicker/dateFieldOptions';
  import {alerts} from 'Store/globalStore';
  import {onMount} from 'svelte';
  import {newStyleStore} from 'Store/newStyleStore';

  let formCFilingDate: string = $formCFilingDateStore.formCFilingDate;
  let initialDate: string;

  $: isLoading = false;

  const handleDateChange = (event: CustomEvent<HookProps>) => {
    if (formCFilingDate !== initialDate) {
      isFormCFilingDateChanged.set(true);
    }

    const [date, dateInEt] = dateWithZone(event.detail[0][0], LUXON_ZONE);

    formCFilingDate = date;
    temporalFormCFilingDateETStore.set(dateInEt);
  };

  const handleSubmit = async () => {
    isLoading = true;

    const response = await formCFilingDateStore.updateRequest(
      $temporalFormCFilingDateETStore
    );
    if (!response.error) {
      alerts.add(
        'success',
        'Form C filing date saved successfully',
        true,
        true
      );
    } else {
      alerts.add('danger', response.error, true, true);
    }

    isLoading = false;
  };

  onMount(() => {
    if ($formCFilingDateStore.formCFilingDate) {
      const date = DateTime.fromISO(
        $formCFilingDateStore.formCFilingDate
      ).setZone(LUXON_ZONE);

      initialDate = date.toFormat(LUXON_FORMAT);
      formCFilingDate = date.toFormat(LUXON_FORMAT);
      temporalFormCFilingDateETStore.set(date.toISO());
    }
  });
</script>

<div
  class={$newStyleStore ? 'new-style-container' : 'date-field'}
  data-testid="form-c-filing-date"
>
  {#if $newStyleStore}
    <div class="label">Form C filing date</div>
  {:else}
    <Label text="Form C filing date" />
  {/if}
  <DateTimePicker
    options={dateFieldOptions()}
    {handleDateChange}
    bind:value={formCFilingDate}
  />
  {#if !$newStyleStore}
    <button
      disabled={isLoading || !$temporalFormCFilingDateETStore}
      class="button"
      data-testid="save-date-button"
      on:click={handleSubmit}
    >
      <span>Save date</span>
    </button>
  {/if}
</div>

<style>
  :global(.label-container) {
    text-align: right;
    margin-right: 2rem;
    width: 13rem;
  }

  :global(.input-container) {
    width: 100%;
    margin-top: 0px !important;
    margin-right: 1rem;
  }

  .new-style-container {
    display: flex;
    align-items: center;

    & > .label {
      color: var(--Gray-800, #1d2939);
      font-size: 0.875rem;
      font-weight: 500;
      min-width: 50%;
    }

    & > :global(.input-container) {
      margin-right: 0 !important;
    }
  }

  .date-field {
    width: 35rem;
    display: flex;
    align-items: center;

    & > .button {
      display: inline-block;
      background: #2e9990;
      border: 1px solid #2e9990;
      box-shadow: 0px 1px 2px rgba(16, 24, 40, 0.05);
      border-radius: 4px;
      font-family: 'Inter', sans-serif;
      font-style: normal;
      font-weight: 500;
      font-size: 0.875rem;
      line-height: 1.4285714;
      color: #ffffff;
      padding: 0.45rem 0.5rem;
      width: 10rem;

      & > * + * {
        margin-left: 0.5rem;
      }

      &:hover,
      &:disabled {
        filter: contrast(70%) brightness(125%);
      }
    }
  }
</style>
