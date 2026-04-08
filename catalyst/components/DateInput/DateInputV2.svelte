<script lang="ts">
  import type {DateValue} from '@internationalized/date';
  import {melt} from '@melt-ui/svelte';
  import {createDateField} from '@peopledrivemecrazy/fork-melt-ui-svelte-wc';
  import {cn} from 'Catalyst/cn';
  import type {CatalystConfig} from 'Catalyst/components/ThemeContext';
  import {createField} from 'felte';
  import {getContext, onMount} from 'svelte';
  import type {Writable} from 'svelte/store';
  import {uid} from 'uid';
  import type {DateInputProps} from '.';
  import {dateInputTvProps} from '.';
  import BaseInput from '../BaseInput/BaseInput.svelte';
  import {formatToInputDate, toMeltDate} from './helpers';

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
  // Support of max and min values
  export let maxValue: DateInputProps['maxValue'] = undefined;
  export let minValue: DateInputProps['minValue'] = undefined;
  export let rootElement: DateInputProps['rootElement'] = undefined;

  const catalystConfig = getContext<Writable<CatalystConfig>>('catalystConfig');
  export let size: DateInputProps['size'] =
    $catalystConfig?.defaultVariants?.size;
  export let style: DateInputProps['style'] = $catalystConfig?.defaultVariants
    ?.style as DateInputProps['style'];

  const initialValue = value;

  const {
    field: felteField,
    onInput,
    onBlur,
  } = createField({
    name,
    defaultValue: initialValue,
  });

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
      handleChange(value.next);

      return value.next;
    },
  });

  $: $_disabled = disabled;

  const handleChange = (changedDate: DateValue) => {
    if (!changedDate) {
      value = undefined;
      onInput(undefined);
    } else {
      const date = formatToInputDate({
        year: changedDate.year.toString(),
        month: changedDate.month.toString(),
        day: changedDate.day.toString(),
        format: 'YYYY-MM-DD',
      });

      value = date;
      onInput(date);
    }
  };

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

<div
  bind:this={thisComponent}
  data-hasRootElement={!!rootElement}
  use:felteField
>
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
    <div slot="input" style="display:inline-flex" class="w-full">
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
            on:blur={onBlur}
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
</div>
