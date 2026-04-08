<script lang="ts">
  import type {CalendarDate, DateValue} from '@internationalized/date';
  import {melt} from '@melt-ui/svelte';
  import {createDateField} from '@peopledrivemecrazy/fork-melt-ui-svelte-wc';
  import {cn} from 'Catalyst/cn';
  import type {CatalystConfig} from 'Catalyst/components/ThemeContext';
  import {createEventDispatcher, getContext, onMount} from 'svelte';
  import type {Writable} from 'svelte/store';
  import {writable} from 'svelte/store';
  import {uid} from 'uid';
  import type {DateInputProps} from '.';
  import {dateInputTvProps} from '.';
  import BaseInput from '../BaseInput/BaseInput.svelte';
  import {
    formatToInputDate,
    formatToVanillaDate,
    fromMeltDate,
    toMeltDate,
  } from './helpers';

  type $$Props = DateInputProps;
  $: klass = $$restProps.class;

  export let id: DateInputProps['id'] = uid();
  export let name: DateInputProps['name'] = '';
  export let labelText: DateInputProps['labelText'] = '';
  export let disabled: DateInputProps['disabled'] = false;
  export let invalid: DateInputProps['invalid'] = false;
  export let value: DateInputProps['value'] = undefined;
  export let labelTestId: DateInputProps['labelTestId'] = uid();
  export let inputTestId: DateInputProps['inputTestId'] = uid();
  export let floating: DateInputProps['floating'] = false;
  //   Support dayjs format
  export let format: DateInputProps['format'] = 'DD-MM-YYYY';
  // Support of max and min values
  export let maxValue: DateInputProps['maxValue'] = undefined;
  export let minValue: DateInputProps['minValue'] = undefined;
  export let rootElement: DateInputProps['rootElement'] = undefined;

  const catalystConfig = getContext<Writable<CatalystConfig>>('catalystConfig');
  export let size: DateInputProps['size'] =
    $catalystConfig?.defaultVariants?.size;
  export let style: DateInputProps['style'] = $catalystConfig?.defaultVariants
    ?.style as DateInputProps['style'];

  const dispatch = createEventDispatcher<{
    change: {
      date: string;
      formattedDate: string | undefined;
      segments: {day: number; month: number; year: number};
    };
    touched: boolean;
  }>();

  // satisfies the value in the createDateField
  const calendarDate = writable<CalendarDate | undefined>();

  $: $calendarDate = toMeltDate(value);

  $: vanillaDate = formatToVanillaDate(value);

  $: baseDateInputTvSlots = dateInputTvProps({
    floating,
    disabled,
    invalid: $isInvalid || invalid,
    size,
    style,
  });

  $: hasNoValues =
    $segmentContentsObj.day === null &&
    $segmentContentsObj.month === null &&
    $segmentContentsObj.year === null;

  const _segments: HTMLDivElement[] = [];
  let _focusedSegment = false;

  $: if (!hasNoValues) {
    floating = true;
  }
  const {
    elements: {field, segment},
    states: {segmentContents, segmentValues, isInvalid, segmentContentsObj},
    options: {disabled: _disabled},
  } = createDateField({
    rootElement,
    ids: {
      label: `label-${id}`,
    },
    // TODO: debounce value updates from consumer
    // Workaround for now is to use IntersectionObserver; see below
    // value: calendarDate,
    maxValue,
    minValue,
    onValueChange: value => {
      if (fromMeltDate(value.next) !== '') {
        handleChange(value.next);
      }
      return value.next;
    },
  });

  $: $_disabled = disabled;

  const handleChange = (value: DateValue) => {
    const yearString = $segmentValues.year?.toString() || value.year.toString();
    const monthString =
      $segmentValues.month?.toString() || value.month.toString();
    const dayString = $segmentValues.day?.toString() || value.day.toString();

    const date = formatToInputDate({
      year: yearString,
      month: monthString,
      day: dayString,
      format: 'YYYY-MM-DD',
    });
    const formattedDate = formatToInputDate({
      year: yearString,
      month: monthString,
      day: dayString,
      format,
    });

    // Only dispatch change event if we have a valid date
    // This ensures that incomplete years (1-3 digits) don't emit invalid dates
    if (date && formattedDate) {
      dispatch('change', {
        date,
        formattedDate, // formatToInputDate already returns a string
        segments: {
          day: $segmentValues.day,
          month: $segmentValues.month,
          year: $segmentValues.year,
        },
      });
    }
  };

  // dispatch the touched event when any segment is focused
  $: dispatch('touched', _focusedSegment);

  // Needed for updating the value when inside a web component
  // Ideally value: calendarDate inside the createDateField, but that doesn't work with web components
  // This works with web components and normal components.
  let thisComponent: HTMLElement;

  const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      if (value) {
        const _date = toMeltDate(value);
        if (_date) {
          $segmentValues.day = _date.day;
          $segmentValues.month = _date.month;
          $segmentValues.year = _date.year;
        }
      }
      observer.disconnect();
    }
  });

  onMount(() => {
    observer.observe(thisComponent);
    return () => {
      observer.disconnect();
    };
  });
</script>

<div bind:this={thisComponent} data-hasRootElement={!!rootElement}>
  <BaseInput
    {...$$restProps}
    label={labelText}
    invalid={$isInvalid || invalid}
    {disabled}
    {floating}
    {inputTestId}
    {labelTestId}
    {style}
    {size}
    class={cn(baseDateInputTvSlots.base(), klass)}
    on:blur
    on:click={() => {
      if (_segments) {
        _segments[0].focus();
      }
    }}
  >
    <div
      slot="input"
      data-testid={inputTestId}
      style="display:inline-flex"
      class="w-full"
    >
      <!-- svelte-ignore a11y-no-static-element-interactions -->
      <div use:melt={$field} class={baseDateInputTvSlots.segments()}>
        {#each $segmentContents as seg, i (i)}
          <div
            bind:this={_segments[i]}
            use:melt={$segment(seg.part)}
            class={cn(baseDateInputTvSlots.segment())}
            class:opacity-0={!_focusedSegment && hasNoValues}
            on:focus={() => {
              _focusedSegment = true;
            }}
            on:m-focusout={() => {
              if (hasNoValues) {
                floating = false;
              }
              _focusedSegment = false;
            }}
            on:blur
          >
            <div
              data-testid={`date-input-segment-${seg.part}`}
              class={baseDateInputTvSlots.segmentValue()}
            >
              {seg.value}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </BaseInput>

  <input hidden {name} data-testid="hidden-input" bind:value={vanillaDate} />
</div>
