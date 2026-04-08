<script lang="ts">
  import {createDateRangePicker, melt} from '@melt-ui/svelte';
  import {onMount} from 'svelte';
  import {cn} from 'Catalyst/cn';
  import {IconButton} from 'Catalyst/components/IconButton';
  import {parseDate} from '@internationalized/date';
  import {fade} from 'svelte/transition';
  import {type DateRangePickerProps, dateRangePickerTvProps} from '.';
  import {
    dateRangePickerSlotsButtonPreviousStyle,
    dateRangePickerSlotsButtonPreviousSize,
    dateRangePickerSlotsButtonPreviousGlyph,
    dateRangePickerSlotsButtonNextStyle,
    dateRangePickerSlotsButtonNextSize,
    dateRangePickerSlotsButtonNextGlyph,
  } from 'Catalyst/tokens/output/date-range-picker/date-range-picker';
  import {CalendarButton} from 'Catalyst/components/DateRangePicker/Components/CalendarButton';
  import {type CalendarButtonProps} from 'Catalyst/components/DateRangePicker/Components/CalendarButton';
  import {createEventDispatcher} from 'svelte';

  export let startDate: DateRangePickerProps['startDate'] = '';
  export let endDate: DateRangePickerProps['endDate'] = '';
  export let isOpen: DateRangePickerProps['isOpen'] = true;
  export let outsideClose: DateRangePickerProps['outsideClose'] = true;
  export let maxValue: DateRangePickerProps['maxValue'] = null;
  export let sharp: DateRangePickerProps['sharp'] = false;
  export let shadow: DateRangePickerProps['shadow'] = true;

  let calendarContainer: HTMLElement;

  const dateRangePickerSlots = dateRangePickerTvProps({shadow});
  const dispatch = createEventDispatcher();

  const {
    elements: {calendar, heading, grid, cell},
    states: {months, headingValue, weekdays, value},
    helpers: {isSelectionEnd, isSelectionStart, isSelected, nextPage, prevPage},
  } = createDateRangePicker({
    defaultValue: {
      start: startDate ? parseDate(startDate) : null,
      end: endDate ? parseDate(endDate) : null,
    },
    pagedNavigation: false,
    maxValue: maxValue && parseDate(maxValue),
  });

  $: startDate = $value.start?.toString();
  $: endDate = $value.end?.toString();

  const calendarButtonState = (
    date,
    meltCell
  ): CalendarButtonProps['state'] => {
    if ($isSelectionStart(date) || $isSelectionEnd(date)) {
      return 'selected';
    } else if (
      $isSelected(date) ||
      meltCell['data-highlighted'] !== undefined ||
      meltCell['data-range-highlighted'] !== undefined
    ) {
      return 'inRange';
    } else if (meltCell['data-today'] !== undefined) {
      return 'today';
    } else if (meltCell['data-disabled'] !== undefined) {
      return 'disabled';
    } else {
      return 'default';
    }
  };

  const handleClickOutside = (event: Event) => {
    const target = event.target as HTMLElement;
    if (!outsideClose) return;

    if (event && calendarContainer && !calendarContainer.contains(target)) {
      isOpen = false;
    }
  };

  const handleDateSelect = () => {
    if ($value.start && $value.end) {
      dispatch('select', {
        startDate: $value.start.toString(),
        endDate: $value.end.toString(),
      });
    }
  };

  onMount(() => {
    window.addEventListener('click', evt => handleClickOutside(evt));
  });
</script>

{#if isOpen}
  <div
    data-testid="date-range-picker-calendar"
    bind:this={calendarContainer}
    use:melt={$calendar}
    class={cn(dateRangePickerSlots.base())}
    class:rounded-none={sharp}
    transition:fade={{duration: 150}}
  >
    <header class={cn(dateRangePickerSlots.headerActions())}>
      <IconButton
        style={dateRangePickerSlotsButtonPreviousStyle}
        size={dateRangePickerSlotsButtonPreviousSize}
        icon={dateRangePickerSlotsButtonPreviousGlyph}
        on:click={prevPage}
        data-testid="date-range-picker-prev-month-button"
      />
      <div
        use:melt={$heading}
        class={cn(dateRangePickerSlots.monthYearLabel())}
      >
        {$headingValue}
      </div>
      <IconButton
        style={dateRangePickerSlotsButtonNextStyle}
        size={dateRangePickerSlotsButtonNextSize}
        icon={dateRangePickerSlotsButtonNextGlyph}
        on:click={nextPage}
        data-testid="date-range-picker-next-month-button"
      />
    </header>
    <div>
      {#each $months as month}
        <div use:melt={$grid} class={cn(dateRangePickerSlots.dateGrid())}>
          <div class={cn(dateRangePickerSlots.gridHeaderRow())}>
            {#each $weekdays as day}
              <div class={cn(dateRangePickerSlots.gridHeader())}>
                <span class={cn(dateRangePickerSlots.gridHeaderLabel())}
                  >{day}</span
                >
              </div>
            {/each}
          </div>
          {#each month.weeks as dates}
            <div class={cn(dateRangePickerSlots.gridRow())}>
              {#each dates as date}
                {@const meltCell = $cell(date, month.value)}
                <CalendarButton
                  {meltCell}
                  day={date.day}
                  state={calendarButtonState(date, meltCell)}
                  on:click={handleDateSelect}
                />
              {/each}
            </div>
          {/each}
        </div>
      {/each}
    </div>
  </div>
{/if}
