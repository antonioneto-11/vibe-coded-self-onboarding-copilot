<script lang="ts">
  import {Button} from 'Catalyst/components/Button';
  import {DateRangePicker} from 'Catalyst/components/DateRangePicker';
  import Menu from 'Catalyst/components/Menu/Menu.svelte';
  import {MenuItemDefault} from 'Catalyst/components/MenuItemDefault';
  import {Modal} from 'Catalyst/components/Modal';
  import {createEventDispatcher} from 'svelte';
  import {
    getCustomSelectionLabel,
    type DateRange,
  } from 'Utility/dateRangePicker';
  import {getLocalTimeZone, today} from '@internationalized/date';
  import type {MenuProps} from 'Catalyst/components/Menu';

  const localTZ = getLocalTimeZone();
  const currentDate = today(localTZ);

  const dispatch = createEventDispatcher();

  export let datesRanges: Map<string, DateRange>;
  export let defaultRange: DateRange;
  export let buttonLabel: string = defaultRange.label;
  export let menuOpen: boolean = false;
  export let placement: MenuProps['placement'] = 'bottom-end';

  let dateRangePickerOpen: boolean = false;

  let startDate: string = '';
  let endDate: string = '';

  $: disabledApplyButton = !startDate || !endDate;
  $: tempCustomSelectionLabel = getCustomSelectionLabel(startDate, endDate);

  const handleRangeSelection = async (dateRange: DateRange): Promise<void> => {
    buttonLabel = dateRange.label;
    menuOpen = false;
    dispatch('rangeSelected', {
      startDate: dateRange.startDate,
      endDate: dateRange.endDate,
    });
  };

  const openDateRangePicker = (): void => {
    dateRangePickerOpen = true;
    menuOpen = false;
  };

  const handleCustomSelection = (event: CustomEvent): void => {
    const detail = event.detail;

    startDate = detail.startDate;
    endDate = detail.endDate;
  };

  const applyCustomSelection = (): void => {
    buttonLabel = getCustomSelectionLabel(startDate, endDate);
    dateRangePickerOpen = false;
    dispatch('rangeSelected', {startDate: startDate, endDate: endDate});
  };

  const handleMenuItemClick = (range: string, value: DateRange): void => {
    if (range === 'custom') {
      openDateRangePicker();
    } else {
      handleRangeSelection(value);
    }
  };
</script>

<div>
  <slot name="trigger" />
  <Menu style="default" bind:open={menuOpen} {placement}>
    {#each datesRanges.entries() as [range, value]}
      <MenuItemDefault
        label={value.label}
        on:click
        on:click={() => handleMenuItemClick(range, value)}
      />
    {/each}
  </Menu>
</div>
<Modal
  bind:open={dateRangePickerOpen}
  size="compact"
  title="Select custom date range"
>
  <svelte:fragment slot="body">
    <div
      class="px-4 py-2.5 text-center font-medium text-sm border-b border-b-gray-300"
      class:text-gray-500={!tempCustomSelectionLabel}
      class:text-gray-700={tempCustomSelectionLabel}
    >
      {#if tempCustomSelectionLabel}
        {tempCustomSelectionLabel}
      {:else}
        MM DD YYYY – MM DD YYYY
      {/if}
    </div>
    <DateRangePicker
      outsideClose={false}
      on:select={handleCustomSelection}
      bind:startDate
      bind:endDate
      maxValue={currentDate.toString()}
      sharp
    />
  </svelte:fragment>
  <svelte:fragment slot="footer">
    <Button
      label="Cancel"
      style="outlined"
      size="md"
      on:click
      on:click={() => (dateRangePickerOpen = false)}
    />
    <Button
      label="Apply"
      style="filled"
      size="md"
      on:click
      on:click={applyCustomSelection}
      disabled={disabledApplyButton}
    />
  </svelte:fragment>
</Modal>
