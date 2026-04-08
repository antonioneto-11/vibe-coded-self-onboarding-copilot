<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {createEventDispatcher} from 'svelte';
  import type {ForecastingInputsEvent} from 'Types/deals/analytics/dealForecasting';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {humanShortDateLocal} from 'Utility/formatters/dates';
  import EventsPopover from 'Components/deals/analytics/DealForecasting/EventsPopover.svelte';
  import {createEventSchema} from 'Utility/deals/analytics/dealForecasting';
  import {percentageMask} from 'Utility/formatters/mask';

  const dispatch = createEventDispatcher();

  export let events: ForecastingInputsEvent[];
  export let campaignDurationStartDate: string;
  export let campaignDurationEndDate: string;
  let currentEventValid: boolean = true;
  const eventChipComponent: HTMLElement[] = [];
  let clickedEventIndex: number | null = null;

  $: event = events[clickedEventIndex];
  $: if (clickedEventIndex !== null) {
    dispatch('openingEventPopover');
  }

  const handleAddEvent = (): void => {
    if (!currentEventValid) {
      return;
    }
    events = [
      ...events,
      {
        name: 'Untitled event',
        startDate: '',
        endDate: '',
        percentageOfTotalEventsBudget: '',
      },
    ];
    clickedEventIndex = events.length - 1;
  };

  const handleRemoveEvent = (event: Event, index: number): void => {
    event.stopPropagation();
    events = events.filter((_, i) => i !== index);
    eventChipComponent.splice(index, 1);
    clickedEventIndex = null;
    currentEventValid = true;
    dispatch('eventsChanged', events);
  };

  const handleClickEvent = (index: number): void => {
    if (!currentEventValid) {
      return;
    }
    clickedEventIndex = index;
  };

  const handleClosePopover = (): void => {
    clickedEventIndex = null;
    currentEventValid = true;
    dispatch('eventsChanged', events);
  };

  $: otherEvents = events
    .filter((_, index) => index !== clickedEventIndex)
    .reduce(
      (acc, event) => ({
        totalBudget:
          acc.totalBudget + Number(event.percentageOfTotalEventsBudget || 0),
        names: [...acc.names, event.name.toLowerCase().trim()],
      }),
      {totalBudget: 0, names: []}
    );

  $: schema = createEventSchema(
    otherEvents,
    campaignDurationStartDate,
    campaignDurationEndDate
  );

  $: eventElement = eventChipComponent[clickedEventIndex];
</script>

<div class="mt-[36px]" data-testid="events-container">
  <div class="flex flex-row justify-between">
    <p class="font-500 text-gray-700">Events</p>
    <Button
      label="Add event"
      style="outlined"
      leadingIcon="add"
      data-testid="add-event-button"
      disabled={!currentEventValid}
      on:click={handleAddEvent}
    />
  </div>
  {#if events.length > 0}
    <div
      class="relative flex flex-row flex-wrap gap-2 mt-2"
      id="events-list"
      data-testid="events-list"
    >
      {#each events as event, index}
        <div
          id={`event-name-${index}`}
          class="relative min-w-[171px] max-w-[350px] cursor-pointer flex flex-row gap-4 py-3 px-4 border !border-[#eaecf0] rounded-2xl"
          class:event-chip-clicked={clickedEventIndex === index}
          bind:this={eventChipComponent[index]}
          use:accessibilityClick={() => handleClickEvent(index)}
        >
          <div class="flex flex-col gap-1 flex-1 min-w-0">
            <p
              class="text-sm text-[#2E9990] font-medium truncate"
              title={event.name}
            >
              {event.name}
            </p>
            <p class="text-xs text-[#60728E] font-normal leading-5">
              {percentageMask(event.percentageOfTotalEventsBudget || 0)} budget •
              {event.startDate ? humanShortDateLocal(event.startDate) : ''} -
              {event.endDate ? humanShortDateLocal(event.endDate) : ''}
            </p>
          </div>
          <button
            class="flex items-center cursor-pointer"
            on:click={event => handleRemoveEvent(event, index)}
            data-testid="remove-event-button-{index}"
            disabled={!currentEventValid && clickedEventIndex !== index}
          >
            <Icon name="delete" />
          </button>
        </div>
      {/each}
      {#if event}
        {#key campaignDurationStartDate + campaignDurationEndDate}
          <EventsPopover
            bind:event
            bind:clickedEventIndex
            bind:currentEventValid
            {eventElement}
            {schema}
            on:close={handleClosePopover}
          />
        {/key}
      {/if}
    </div>
  {/if}
</div>

<style lang="scss">
  .event-chip-clicked {
    border-color: #abd6d3 !important;
    background: #fafcfc;
  }
</style>
