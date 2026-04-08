<script context="module">
  import {Story, Template} from '@storybook/addon-svelte-csf';
  import {FilterBadgeV2} from '.';

  export const meta = {
    title: 'Molecules/FilterBadgeV2',
    component: FilterBadgeV2,
  };
</script>

<script lang="ts">
  import {writable} from 'svelte/store';
  import {onMount} from 'svelte';
  import type {FilterBadgeV2Props} from '.';

  const textFilterOptions = [
    'Active',
    'Pending',
    'Completed',
    'Cancelled',
    'Draft',
  ];

  const dynamicOptions = writable<string[]>([
    'Initial Option 1',
    'Initial Option 2',
  ]);
  const dynamicSelectionState = writable<string[] | null>(null);

  onMount(() => {
    const timer = setTimeout(() => {
      dynamicOptions.set([
        ...$dynamicOptions,
        'Updated Option 1',
        'Updated Option 2',
        'Updated Option 3',
      ]);
    }, 5000);

    return () => clearTimeout(timer);
  });

  const textFilterOptionsWithKeys = [
    {key: 'active', label: 'Active'},
    {key: 'pending', label: 'Pending'},
    {key: 'completed', label: 'Completed'},
    {key: 'cancelled', label: 'Cancelled'},
  ];

  const textFilter1State = writable<string[] | null>(null);
  const textFilter2State = writable<string[] | null>(['Active']);
  const textFilter3State = writable<string[] | null>(['Active', 'Pending']);
  const textFilter4State = writable<string[] | null>(null);
  const numberFilter1State = writable<{
    min: number | null;
    max: number | null;
  } | null>(null);
  const numberFilter2State = writable<{
    min: number | null;
    max: number | null;
  } | null>({
    min: 1000,
    max: 5000,
  });
  const numberFilter3State = writable<{
    min: number | null;
    max: number | null;
  } | null>({
    min: 100,
    max: null,
  });
  const numberFilter4State = writable<{
    min: number | null;
    max: number | null;
  } | null>({
    min: null,
    max: 5000,
  });

  const dateFilter1State = writable<{
    start: string | null;
    end: string | null;
  } | null>(null);
  const dateFilter2State = writable<{
    start: string | null;
    end: string | null;
  } | null>({
    start: '2024-01-01',
    end: '2024-01-15',
  });
  const dateFilter3State = writable<{
    start: string | null;
    end: string | null;
  } | null>({
    start: '2024-06-01',
    end: '2024-12-31',
  });

  const createTextFilterHandler = (
    state: ReturnType<typeof writable<string[] | null>>
  ) => {
    return {
      valueChanged: (key: string, value: string[] | null) => {
        state.set(value);
        console.log('Text filter value changed:', {key, value});
      },
      filterRemoved: (key: string) => {
        state.set(null);
        console.log('Text filter removed:', {key});
      },
    };
  };

  const dynamicHandlers = createTextFilterHandler(dynamicSelectionState);

  const createNumberFilterHandler = (
    state: ReturnType<
      typeof writable<{min: number | null; max: number | null} | null>
    >
  ) => {
    return {
      valueChanged: (
        key: string,
        value: {min: number | null; max: number | null} | null
      ) => {
        state.set(value);
        console.log('Number filter value changed:', {key, value});
      },
      filterRemoved: (key: string) => {
        state.set(null);
        console.log('Number filter removed:', {key});
      },
    };
  };

  const createDateFilterHandler = (
    state: ReturnType<
      typeof writable<{start: string | null; end: string | null} | null>
    >
  ) => {
    return {
      valueChanged: (
        key: string,
        value: {start: string | null; end: string | null} | null
      ) => {
        state.set(value);
        console.log('Date filter value changed:', {key, value});
      },
      filterRemoved: (key: string) => {
        state.set(null);
        console.log('Date filter removed:', {key});
      },
    };
  };

  const textFilter1Handlers = createTextFilterHandler(textFilter1State);
  const textFilter2Handlers = createTextFilterHandler(textFilter2State);
  const textFilter3Handlers = createTextFilterHandler(textFilter3State);
  const textFilter4Handlers = createTextFilterHandler(textFilter4State);
  const numberFilter1Handlers = createNumberFilterHandler(numberFilter1State);
  const numberFilter2Handlers = createNumberFilterHandler(numberFilter2State);
  const numberFilter3Handlers = createNumberFilterHandler(numberFilter3State);
  const numberFilter4Handlers = createNumberFilterHandler(numberFilter4State);
  const dateFilter1Handlers = createDateFilterHandler(dateFilter1State);
  const dateFilter2Handlers = createDateFilterHandler(dateFilter2State);
  const dateFilter3Handlers = createDateFilterHandler(dateFilter3State);

  // Helper functions to create props objects
  const createTextFilterProps = (
    key: string,
    label: string,
    value: string[] | null,
    options: string[] | {key: string; label: string}[],
    searchable = false,
    multiple = true
  ): FilterBadgeV2Props => ({
    type: 'text',
    label,
    key,
    value,
    config: {
      options,
      searchable,
      multiple,
    },
  });

  const createNumberFilterProps = (
    key: string,
    label: string,
    value: {min: number | null; max: number | null} | null,
    config: {
      prefix?: string;
      suffix?: string;
      minPlaceholder?: string;
      maxPlaceholder?: string;
    }
  ): FilterBadgeV2Props => ({
    type: 'number',
    label,
    key,
    value,
    config,
  });

  const createDateFilterProps = (
    key: string,
    label: string,
    value: {start: string | null; end: string | null} | null,
    config: {
      minPlaceholder?: string;
      maxPlaceholder?: string;
    } = {}
  ): FilterBadgeV2Props => ({
    type: 'date',
    label,
    key,
    value,
    config,
  });

  // Create props for each story instance
  $: textFilter1Props = {
    ...createTextFilterProps(
      'status1',
      'Status',
      $textFilter1State,
      textFilterOptions,
      false,
      true
    ),
    onValueChanged: textFilter1Handlers.valueChanged,
    onFilterRemoved: textFilter1Handlers.filterRemoved,
  };
  $: textFilter2Props = {
    ...createTextFilterProps(
      'status2',
      'Status',
      $textFilter2State,
      textFilterOptions,
      false,
      false
    ),
    onValueChanged: textFilter2Handlers.valueChanged,
    onFilterRemoved: textFilter2Handlers.filterRemoved,
  };
  $: textFilter3Props = {
    ...createTextFilterProps(
      'status3',
      'Status',
      $textFilter3State,
      textFilterOptions,
      false,
      true
    ),
    onValueChanged: textFilter3Handlers.valueChanged,
    onFilterRemoved: textFilter3Handlers.filterRemoved,
  };
  $: textFilter4Props = {
    ...createTextFilterProps(
      'status4',
      'Status',
      $textFilter4State,
      textFilterOptionsWithKeys,
      true,
      true
    ),
    onValueChanged: textFilter4Handlers.valueChanged,
    onFilterRemoved: textFilter4Handlers.filterRemoved,
  };
  $: numberFilter1Props = {
    ...createNumberFilterProps('amount1', 'Amount', $numberFilter1State, {
      prefix: '$',
    }),
    onValueChanged: numberFilter1Handlers.valueChanged,
    onFilterRemoved: numberFilter1Handlers.filterRemoved,
  };
  $: numberFilter2Props = {
    ...createNumberFilterProps('amount2', 'Amount', $numberFilter2State, {
      prefix: '$',
    }),
    onValueChanged: numberFilter2Handlers.valueChanged,
    onFilterRemoved: numberFilter2Handlers.filterRemoved,
  };
  $: numberFilter3Props = {
    ...createNumberFilterProps('amount3', 'Amount', $numberFilter3State, {
      prefix: '$',
    }),
    onValueChanged: numberFilter3Handlers.valueChanged,
    onFilterRemoved: numberFilter3Handlers.filterRemoved,
  };
  $: numberFilter4Props = {
    ...createNumberFilterProps('shares1', 'Shares', $numberFilter4State, {
      suffix: 'shares',
    }),
    onValueChanged: numberFilter4Handlers.valueChanged,
    onFilterRemoved: numberFilter4Handlers.filterRemoved,
  };

  $: dateFilter1Props = {
    ...createDateFilterProps('created1', 'Created Date', $dateFilter1State),
    onValueChanged: dateFilter1Handlers.valueChanged,
    onFilterRemoved: dateFilter1Handlers.filterRemoved,
  };
  $: dateFilter2Props = {
    ...createDateFilterProps('created2', 'Created Date', $dateFilter2State),
    onValueChanged: dateFilter2Handlers.valueChanged,
    onFilterRemoved: dateFilter2Handlers.filterRemoved,
  };
  $: dateFilter3Props = {
    ...createDateFilterProps('expires1', 'Expires', $dateFilter3State),
    onValueChanged: dateFilter3Handlers.valueChanged,
    onFilterRemoved: dateFilter3Handlers.filterRemoved,
  };
</script>

<Template>
  <div class="space-y-8 p-4">
    <slot />
  </div>
</Template>

<Story name="Text Filters">
  <div>
    <h3 class="text-lg font-semibold mb-4">Basic Text Filter (No Selection)</h3>
    <FilterBadgeV2 {...textFilter1Props} />
  </div>
  <div>
    <h3 class="text-lg font-semibold mb-4">Text Filter (Single Selection)</h3>
    <FilterBadgeV2 {...textFilter2Props} />
  </div>
  <div>
    <h3 class="text-lg font-semibold mb-4">Text Filter (Multiple Selection)</h3>
    <FilterBadgeV2 {...textFilter3Props} />
  </div>
  <div>
    <h3 class="text-lg font-semibold mb-4">
      Text Filter (Searchable, With Keys)
    </h3>
    <FilterBadgeV2 {...textFilter4Props} />
  </div>
</Story>

<Story name="Number Filters">
  <div class="space-y-6">
    <div>
      <h3 class="text-lg font-semibold mb-4">
        Basic Number Filter (No Selection)
      </h3>
      <FilterBadgeV2 {...numberFilter1Props} />
    </div>

    <div>
      <h3 class="text-lg font-semibold mb-4">Number Filter (Range)</h3>
      <FilterBadgeV2 {...numberFilter2Props} />
    </div>

    <div>
      <h3 class="text-lg font-semibold mb-4">Number Filter (Min Only)</h3>
      <FilterBadgeV2 {...numberFilter3Props} />
    </div>

    <div>
      <h3 class="text-lg font-semibold mb-4">
        Number Filter (Max Only, With Suffix)
      </h3>
      <FilterBadgeV2 {...numberFilter4Props} />
    </div>
  </div>
</Story>

<Story name="Date Filters">
  <div class="space-y-6">
    <div>
      <h3 class="text-lg font-semibold mb-4">
        Basic Date Filter (No Selection)
      </h3>
      <FilterBadgeV2 {...dateFilter1Props} />
    </div>

    <div>
      <h3 class="text-lg font-semibold mb-4">Date Filter (Range Selected)</h3>
      <FilterBadgeV2 {...dateFilter2Props} />
    </div>

    <div>
      <h3 class="text-lg font-semibold mb-4">Date Filter (Different Label)</h3>
      <FilterBadgeV2 {...dateFilter3Props} />
    </div>
  </div>
</Story>

<Story name="Dynamic Options">
  <div>
    <h3 class="text-lg font-semibold mb-4">
      Dynamic Options (Updates after 5 seconds)
    </h3>
    <FilterBadgeV2
      type="text"
      label="Dynamic Status"
      key="dynamic-status"
      value={$dynamicSelectionState}
      config={{
        options: $dynamicOptions,
        multiple: true,
      }}
      onValueChanged={dynamicHandlers.valueChanged}
      onFilterRemoved={dynamicHandlers.filterRemoved}
    />
    <p class="mt-2 text-sm text-gray-500 italic">
      The options above will change from "Initial" to "Updated" after 5 seconds.
    </p>
  </div>
</Story>
