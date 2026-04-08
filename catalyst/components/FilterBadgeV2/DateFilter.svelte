<script lang="ts">
  import type {
    DateFilterValue,
    DateFilterValueChangedCallback,
    MenuCloseCallback,
    DateFilterConfig,
  } from '.';
  import {DateRangePicker} from '../DateRangePicker';
  import Button from '../Button/Button.svelte';

  export let key: string;
  export let value: DateFilterValue = null;
  export let config: DateFilterConfig;
  export let onValueChanged: DateFilterValueChangedCallback;
  export let onMenuClose: MenuCloseCallback;

  let startDate = value?.start ?? '';
  let endDate = value?.end ?? '';
  let lastSyncedValue: DateFilterValue = null;

  $: hasValue = value !== null;

  $: {
    if (value !== lastSyncedValue) {
      lastSyncedValue = value;
      if (value) {
        startDate = value.start ?? '';
        endDate = value.end ?? '';
      } else {
        startDate = '';
        endDate = '';
      }
    }
  }

  const handleDateSelect = (
    event: CustomEvent<{startDate: string; endDate: string}>
  ) => {
    const {startDate: start, endDate: end} = event.detail;
    onValueChanged(key, {start, end});
    onMenuClose();
  };

  const handleClear = () => {
    onValueChanged(key, null);
    onMenuClose();
  };
</script>

<div class="flex flex-col gap-3" data-testid={`filter-date-container-${key}`}>
  <DateRangePicker
    bind:startDate
    bind:endDate
    isOpen={true}
    outsideClose={false}
    sharp={true}
    shadow={false}
    on:select={handleDateSelect}
  />

  {#if hasValue}
    <div class="px-3 pb-3">
      <Button
        label="Clear"
        size="40dp"
        style="outlined"
        on:click={handleClear}
        data-testid={`filter-date-clear-${key}`}
      />
    </div>
  {/if}
</div>
