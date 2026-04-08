<script lang="ts">
  import {getContext} from 'svelte';
  import {DateTime} from 'luxon';

  import type {FieldsSetter, Obj} from '@felte/common/dist/esm/types';
  import type {
    IncentivePlanData,
    IncentivePlanTierData,
  } from 'Types/incentivePlan/incentiveTypes';
  import {IncentiveTierStatus} from 'Types/incentivePlan/incentiveTypes';

  import {newStyleStore} from 'Store/newStyleStore';
  import {getPercentageMaskOption} from 'Utility/formatters/mask';
  import {isoDateToString} from 'Utility/deals/settings/IncentivesSettings';

  import {Row} from 'Components/Common/DataTable/Table.svelte';
  import TrashIcon from 'Components/Company/Common/icons/TrashIcon.svelte';
  import DateTimePicker from 'Components/Common/Form/DateTimePicker.svelte';
  import MaskedInput from 'Components/Common/FormManager/MaskedInput.svelte';

  export let incentivePlan: IncentivePlanData;
  export let incentiveTier: IncentivePlanTierData;
  export let tierIndex: number = 0;
  export let editingPlan: boolean = false;
  export let previousTier: IncentivePlanTierData;
  export let onDeleteTier: Function;
  export let fundedByEnabled: boolean;

  const formManagerContext = getContext<{
    setFields: FieldsSetter<Obj, string>;
  }>('formManager');

  const FORMAT = 'MMM dd, yyyy - hh:mm a ZZZZ';
  const MINUTE_INCREMENT_STEP = 30;

  let now = DateTime.now();
  const currentMinutes = now.toObject().minute;
  now = now.plus({
    minutes:
      Math.ceil(currentMinutes / MINUTE_INCREMENT_STEP) *
        MINUTE_INCREMENT_STEP -
      currentMinutes,
  });

  const dateFieldOptions = {
    allowInvalidPreload: true,
    altInput: true,
    altFormat: FORMAT,
    dateFormat: 'Z',
    enableTime: true,
    minDate: now.toISO(),
    minuteIncrement: MINUTE_INCREMENT_STEP,
    formatDate: (date: Date, format: string) => {
      if (format === 'Z') return DateTime.fromJSDate(date).toUTC().toISO();

      return DateTime.fromJSDate(date).toFormat(format);
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    onReady: (_a: any, _b: any, {input}: any) => {
      input.onkeydown = function (e: KeyboardEvent) {
        if (['Delete', 'Escape'].includes(e.code)) {
          this._flatpickr.clear();
        }
      };
    },
  };

  const calculateFundedBy = (
    endAt: string,
    deadlineEnabled: boolean
  ): string => {
    if (endAt === '' || !deadlineEnabled) return '';

    const formattedDate = DateTime.fromISO(endAt)
      .plus({days: incentivePlan?.funded_by_offset || 0})
      .toFormat(FORMAT);

    if (formattedDate === 'Invalid DateTime') return endAt;

    return formattedDate;
  };

  $: {
    // keep start at in sync with previous tier, vital for yup validation
    incentiveTier.start_at = previousTier?.end_at ?? incentivePlan.active_at;
    if (editingPlan)
      formManagerContext?.setFields(
        `tiers.${tierIndex}.start_at`,
        incentiveTier.start_at,
        true
      );
  }

  const editableStartDate =
    !incentiveTier.id ||
    DateTime.now().toUTC().toISO() < incentiveTier.start_at;

  const firstTier = tierIndex === 0;
</script>

{#if !incentiveTier._delete}
  <Row
    class="incentive-row {$newStyleStore ? 'new-style' : ''}"
    index={tierIndex}
  >
    <!-- It is needed to correct the offset of errors object in the form manager  -->
    {#if editingPlan}
      <input
        data-testid="incentive-row-{incentiveTier.humanized_index}-editing-plan"
        type="hidden"
        name={`tiers.${tierIndex}.index`}
        value={tierIndex}
      />
    {/if}
    <td
      data-label="Plan"
      data-testid="incentive-row-{incentiveTier.humanized_index}-plan"
    >
      <span class="text-capitalize">
        {incentivePlan.humanized_index ?? ''}
      </span>
    </td>
    <td
      data-label="Tier"
      data-testid="incentive-row-{incentiveTier.humanized_index}-tier"
    >
      {incentiveTier.humanized_index}
    </td>
    <td
      data-label="Start Date"
      data-testid="incentive-row-{incentiveTier.humanized_index}-start"
      class="w-max"
    >
      <div>
        {#if editableStartDate}
          {#if firstTier}
            <DateTimePicker
              options={dateFieldOptions}
              handleDateChange={event => {
                const convertedDate = DateTime.fromJSDate(
                  event.detail[0][0]
                ).toISO();

                incentivePlan.active_at = convertedDate;
              }}
              name="start_at"
              value={incentivePlan.active_at}
              bind:formattedValue={incentivePlan.active_at}
            />
          {:else}
            {isoDateToString(previousTier.end_at)}
          {/if}
        {:else}
          {isoDateToString(incentiveTier.start_at)}
        {/if}
      </div>
    </td>
    <td
      data-label="End Date"
      data-testid="incentive-row-{incentiveTier.humanized_index}-end"
    >
      <div>
        {#if incentiveTier.status !== IncentiveTierStatus.COMPLETE}
          <DateTimePicker
            options={{
              ...dateFieldOptions,
              minDate:
                incentiveTier.status === IncentiveTierStatus.ACTIVE
                  ? now.toISO()
                  : incentiveTier.start_at,
            }}
            name={`tiers.${tierIndex}.end_at`}
            value={incentiveTier.end_at}
            bind:formattedValue={incentiveTier.end_at}
          />
          <!-- ^^ by not using bind:value the end_at isn't overridden to a Date instance by Flatpickr
            binding to formattedValue keeps end_at in ISO format
            formatted value is the format for the hidden input, not the human readable format used for the altInput
        -->
        {:else}
          {isoDateToString(incentiveTier.end_at)}
        {/if}
      </div>
    </td>
    <td data-label="Funding Deadline">
      <span class="">
        {#if incentiveTier.status === IncentiveTierStatus.COMPLETE}
          {isoDateToString(incentiveTier.funded_by || '')}
        {:else}
          {calculateFundedBy(incentiveTier.end_at, fundedByEnabled)}
        {/if}
      </span>
    </td>
    <td
      data-label="Discount"
      data-testid="incentive-row-{incentiveTier.humanized_index}-percentage"
      class="masked-input"
    >
      {#if incentiveTier.status === IncentiveTierStatus.UPCOMING}
        <MaskedInput
          name={`tiers.${tierIndex}.discount`}
          placeholder={'0.00%'}
          iMaskOptions={getPercentageMaskOption({padFractionalZeros: true})}
          bind:value={incentivePlan.tiers[tierIndex].incentive_percentage}
        />
      {:else}
        {incentiveTier.incentive_percentage}
      {/if}
    </td>
    <td
      data-label="Status"
      data-testid="incentive-row-{incentiveTier.humanized_index}-status"
    >
      <span class="text-capitalize font-weight-bold">
        {incentiveTier.status}
      </span>
    </td>
    <td>
      {#if incentiveTier.status === IncentiveTierStatus.UPCOMING}
        <div
          class="btn"
          on:click={onDeleteTier()}
          on:keydown
          role="button"
          tabindex="0"
          data-testid="tiers.{tierIndex}.delete"
        >
          <TrashIcon />
        </div>
      {/if}
    </td>
  </Row>
{:else}
  <Row class="incentive-row" index={tierIndex}>
    <!-- It is needed to correct the offset of errors object in the form manager  -->
    <input type="hidden" name={`tiers.${tierIndex}._delete`} value={'true'} />
  </Row>
{/if}

<style lang="postcss">
  :global(.incentive-row) {
    & td {
      color: #667085;
      font-weight: 400;
      font-size: 0.9rem;
      border-top: none;
      border-bottom: 1px solid #eaecf0;
      border-left: none;
      padding: 1rem 1.5rem 1rem 1.5rem;
      min-height: 4.5rem;
      margin: auto;
    }
    & :global(.input-container) {
      margin-top: 0px;
    }
    @media screen and (max-width: 767px) {
      & :global(.masked-input) {
        display: flex !important;
        justify-content: space-between;

        & :global(input) {
          width: 100% !important;
          margin-left: 1rem;
        }
      }

      & td::before {
        margin-bottom: 0.5rem;
      }
    }
    & :global(.form-group) {
      margin-bottom: 0px;
    }
    & :global(input) {
      font-size: 0.875rem; /* 14px */
      font-weight: 500;
      text-align: center;
      height: 2.15rem;
      &::placeholder {
        color: #838383 !important;
      }
      &:focus {
        border-color: #2e9990;
        box-shadow:
          inset 0 1px 0 rgb(255 255 255 / 15%),
          0 1px 1px rgb(0 0 0 / 8%),
          0 0 0 0.2rem rgb(73 177 170 / 50%);
        outline: none;
        height: 2.15rem;
      }
    }
    & :global(input[readonly]) {
      background-color: #fff;
      cursor: pointer;
    }
  }
</style>
