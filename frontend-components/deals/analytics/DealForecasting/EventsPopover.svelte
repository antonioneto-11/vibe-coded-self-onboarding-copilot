<script lang="ts">
  import DateInputV2 from 'Catalyst/components/DateInput/DateInputV2.svelte';
  import {IconButton} from 'Catalyst/components/IconButton';
  import MaskedInputV2 from 'Catalyst/components/MaskedInput/MaskedInputV2.svelte';
  import {TextInput} from 'Catalyst/components/TextInput';
  import Form from 'Components/Common/FormManager/Form.svelte';
  import ValidationMessage from 'Components/Common/FormManager/ValidationMessage.svelte';
  import {createEventDispatcher, onMount, onDestroy} from 'svelte';
  import type {Writable} from 'svelte/store';
  import type {ForecastingInputsEvent} from 'Types/deals/analytics/dealForecasting';
  import {getPercentageMaskOption} from 'Utility/formatters/mask';

  const dispatch = createEventDispatcher();

  export let event: ForecastingInputsEvent;
  export let clickedEventIndex: number | null = null;
  export let currentEventValid: boolean = false;
  export let eventElement: HTMLElement | null = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let schema: any;

  let eventDataStore: Writable<ForecastingInputsEvent>;
  let errorList: Writable<Object>;
  let popover: HTMLElement;
  let wiggleIndex: number | null = null;
  let eventFormEl: Form;

  const POPOVER_WIDTH = 550;
  const POPOVER_GAP_BELOW_CHIP = 8;
  const VIEWPORT_EDGE_MARGIN = 16;

  const handleResize = () => {
    if (eventElement) {
      checkOverflow(eventElement);
    }
  };

  onMount(() => {
    window.addEventListener('resize', handleResize);
  });

  onDestroy(() => {
    window.removeEventListener('resize', handleResize);
  });

  const handleClosePopover = (): void => {
    if (!currentEventValid) {
      eventFormEl.validateForm();
      wiggleIndex = clickedEventIndex;
      setTimeout(() => {
        wiggleIndex = null;
      }, 400);
      return;
    }
    dispatch('close');
    eventElement = null;
  };

  const handleNameChange = () => {
    if (event.name === '') {
      $eventDataStore.name = event.name = 'Untitled event';
    }
  };

  export const checkOverflow = (eventElement: HTMLElement) => {
    if (!popover || !eventElement) return;

    const eventsListContainer = eventElement.closest('#events-list');
    if (!eventsListContainer) return;

    const eventRect = eventElement.getBoundingClientRect();
    const containerRect = eventsListContainer.getBoundingClientRect();

    const relativeLeft = eventRect.left - containerRect.left;
    const relativeTop = eventRect.bottom - containerRect.top;
    const viewportWidth = window.innerWidth;

    let leftPosition = relativeLeft;

    const popoverRightEdge = eventRect.left + POPOVER_WIDTH;
    if (popoverRightEdge > viewportWidth - VIEWPORT_EDGE_MARGIN) {
      leftPosition = relativeLeft + eventRect.width - POPOVER_WIDTH;
      leftPosition = Math.max(0, leftPosition);
      const maxLeft = containerRect.width - POPOVER_WIDTH;
      leftPosition = Math.min(leftPosition, maxLeft);
    }

    popover.style.left = `${leftPosition}px`;
    popover.style.top = `${relativeTop + POPOVER_GAP_BELOW_CHIP}px`;
  };

  $: if (eventElement && popover) {
    checkOverflow(eventElement);
  }
</script>

<div
  id={`popover-${clickedEventIndex}`}
  data-testid={`popover-${event.name}`}
  class="absolute z-50 w-[550px] flex flex-col gap-4 bg-white px-4 py-2 border-[1px] shadow-sm rounded-2xl border-[#eaecf0] transition-all duration-150 ease-out"
  class:wiggle={wiggleIndex === clickedEventIndex}
  class:hidden={clickedEventIndex === null}
  bind:this={popover}
>
  {#key clickedEventIndex}
    <Form
      id="event-form"
      {schema}
      bind:valid={currentEventValid}
      bind:this={eventFormEl}
      bind:dataStore={eventDataStore}
      bind:errorList
    >
      <div class="flex flex-row justify-between items-center gap-4 pb-1">
        <p class="font-medium text-gray-600">Event</p>
        <IconButton
          data-testid="close-popover-button"
          icon="close"
          size="sm"
          style="standard"
          on:click={handleClosePopover}
        />
      </div>
      <div class="flex flex-col md:flex-row gap-3 py-2">
        <div class="flex-1">
          <TextInput
            inputTestId={`event-name-${clickedEventIndex}`}
            label="Event name"
            bind:value={event.name}
            name="name"
            on:blur={handleNameChange}
            invalid={!!$errorList?.['name']}
          />
          <ValidationMessage name="name" />
        </div>
        <div class="flex-1">
          <MaskedInputV2
            inputTestId={`event-budget-${clickedEventIndex}`}
            label="Budget"
            iMaskOptions={getPercentageMaskOption()}
            bind:value={event.percentageOfTotalEventsBudget}
            name="percentageOfTotalEventsBudget"
            invalid={!!$errorList?.['percentageOfTotalEventsBudget']}
          />
          <ValidationMessage name="percentageOfTotalEventsBudget" />
        </div>
      </div>
      <div class="flex flex-col md:flex-row gap-3 pt-2 pb-3">
        <div class="flex-1">
          <DateInputV2
            inputTestId={`event-start-date-${clickedEventIndex}`}
            labelText="Start date"
            bind:value={event.startDate}
            name="startDate"
            invalid={!!$errorList?.['startDate']}
          />
          <ValidationMessage name="startDate" />
        </div>
        <div class="flex-1">
          <DateInputV2
            inputTestId={`event-end-date-${clickedEventIndex}`}
            labelText="End date"
            bind:value={event.endDate}
            name="endDate"
            invalid={!!$errorList?.['endDate']}
          />
          <ValidationMessage name="endDate" />
        </div>
      </div>
    </Form>
  {/key}
</div>

<style>
  .wiggle {
    animation: wiggle 0.4s ease-in-out;
  }
  @keyframes wiggle {
    0% {
      transform: translateX(0);
    }

    6.5% {
      transform: translateX(-6px) rotateY(-9deg);
    }

    18.5% {
      transform: translateX(5px) rotateY(7deg);
    }

    31.5% {
      transform: translateX(-3px) rotateY(-5deg);
    }

    43.5% {
      transform: translateX(2px) rotateY(3deg);
    }

    50% {
      transform: translateX(0);
    }
  }
</style>
