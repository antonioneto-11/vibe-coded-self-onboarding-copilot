<script lang="ts">
  import {onMount} from 'svelte';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import FilterConditionRow from './FilterConditionRow.svelte';
  import {reportingStore} from 'Store/deals/cpt/reportingStore';
  import {isConditionComplete} from 'Utility/cpt/types';
  import type {FilterGroup, FilterGroupCondition} from 'Utility/cpt/types';
  import type {FilterableColumn} from 'Utility/campaignPerformanceTracker';

  export let group: FilterGroup;
  export let phaseColumns: FilterableColumn[];

  // Snapshot taken on open — used by Cancel to revert edits
  let snapshot: FilterGroupCondition[] = [];

  onMount(() => {
    snapshot = group.conditions.map(c => ({...c}));
  });

  $: allComplete = group.conditions.every(c => isConditionComplete(c));

  const handleAddRow = () => {
    reportingStore.addConditionToGroup(group.id);
  };

  const handleApply = () => {
    reportingStore.markGroupApplied(group.id);
  };

  const handleCancel = () => {
    if (group.isNew) {
      reportingStore.removeFilterGroup(group.id);
    } else {
      // Restore snapshot: replace the entire conditions array
      reportingStore.setGroupConditions(group.id, snapshot);
      reportingStore.setActiveGroupId(null);
    }
  };
</script>

<div
  class="w-full rounded-xl border border-gray-200 bg-white shadow-sm p-4 flex flex-col gap-3"
  data-testid="filter-group-panel-{group.id}"
>
  <div class="flex flex-col gap-2">
    {#each group.conditions as condition, i (condition.id)}
      <FilterConditionRow
        {group}
        {condition}
        rowIndex={i}
        totalRows={group.conditions.length}
        {phaseColumns}
      />
    {/each}
  </div>

  <div class="flex items-center justify-between">
    <Button
      type="button"
      on:click={handleAddRow}
      data-testid="filter-add-row"
      label="Add row"
      leadingIcon="add"
      style="tonal"
      class="ml-4"
    />

    <div class="flex gap-2">
      <Button
        label="Cancel"
        style="outlined"
        on:click={handleCancel}
        data-testid="filter-panel-cancel"
      />
      <Button
        label="Apply"
        style="filled"
        disabled={!allComplete}
        on:click={handleApply}
        data-testid="filter-panel-apply"
      />
    </div>
  </div>
</div>
