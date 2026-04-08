<script lang="ts">
  import TiersDatePicker from 'Components/deals/IncentiveTiers/Offers/TiersDatePicker.svelte';
  import {
    dateFieldOptions,
    rangeToISO,
    toISO,
  } from 'Utility/tiersDatePicker/tiersDatePicker';
  import type {IncentiveTier} from 'Types/incentiveTier/incentiveTierTypes';

  export let incentiveTier: IncentiveTier;

  let dateRangeFormattedValue = '';
  let fundedByFormattedValue = '';
  const initialActiveAt = incentiveTier.activeAt
    ? new Date(incentiveTier.activeAt)
    : null;
  let dateRangeValue =
    incentiveTier.activeAt && incentiveTier.endAt
      ? [initialActiveAt, new Date(incentiveTier.endAt)]
      : [];
  let fundedByValue = incentiveTier.fundedBy
    ? new Date(incentiveTier.fundedBy)
    : null;

  const forceFuture = !initialActiveAt || initialActiveAt > new Date();
  const dateRangeOptions = {
    minDate: initialActiveAt,
    ...dateFieldOptions(forceFuture, incentiveTier),
    mode: 'range' as const,
    dateFormat: 'd M Y, h:i K',
    conjunction: ' - ',
    onClose: (selectedDates: Date[]) => {
      if (selectedDates && selectedDates.length === 2) {
        const {start, end} = rangeToISO(selectedDates);
        incentiveTier.activeAt = start;
        incentiveTier.endAt = end;
      }
    },
  };

  const fundByOptions = {
    ...dateFieldOptions(true, incentiveTier),
    dateFormat: 'd M Y, h:i K',
    onReady: (selectedDates, dateStr, instance) => {
      instance.calendarContainer?.classList.add(
        'custom-flatpickr-for-consumable-codes'
      );

      if (instance.input?.parentElement) {
        instance.input.parentElement.onkeydown = (e: KeyboardEvent) => {
          if (['Delete', 'Escape'].includes(e.code)) {
            instance.clear();
            incentiveTier.activeAt = null;
          }
        };
      }
    },
    onClose: (selectedDates: Date[]) => {
      if (selectedDates && selectedDates[0]) {
        incentiveTier.fundedBy = toISO(selectedDates[0]);
      }
    },
  };
</script>

<div class="flex flex-col mt-1 mb-2">
  <label
    for="tierRange"
    class="mb-[0.38rem] font-inter text-[0.875rem] font-medium leading-[1.25rem] text-left text-[#344054]"
  >
    Top of funnel date range
  </label>
  <TiersDatePicker
    options={dateRangeOptions}
    name="tierRange"
    id="tierRange"
    bind:value={dateRangeValue}
    bind:formattedValue={dateRangeFormattedValue}
    placeholder="mm/dd/yyyy,--:-- AM - mm/dd/yyyy,--:-- AM"
  />
</div>

<div class="flex flex-col mt-2 mb-4">
  <label
    for="fundedBy"
    class="mb-[0.38rem] font-inter text-[0.875rem] font-medium leading-[1.25rem] text-left text-[#344054]"
  >
    Funding deadline
  </label>
  <TiersDatePicker
    options={fundByOptions}
    name="fundedBy"
    id="fundedBy"
    bind:value={fundedByValue}
    bind:formattedValue={fundedByFormattedValue}
    placeholder="mm/dd/yyyy,--:-- AM"
  />
</div>
