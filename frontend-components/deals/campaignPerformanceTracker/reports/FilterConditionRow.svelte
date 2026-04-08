<script lang="ts">
  import SelectInput from 'Catalyst/components/SelectInput/SelectInput.svelte';
  import FilterValueInput from './FilterValueInput.svelte';
  import {reportingStore} from 'Store/deals/cpt/reportingStore';
  import {OPERATOR_LABELS} from 'Utility/cpt/types';
  import type {FilterGroup, FilterGroupCondition} from 'Utility/cpt/types';
  import type {FilterableColumn} from 'Utility/campaignPerformanceTracker';
  import IconButton from 'Catalyst/components/IconButton/IconButton.svelte';

  export let group: FilterGroup;
  export let condition: FilterGroupCondition;
  export let rowIndex: number;
  export let totalRows: number;
  export let phaseColumns: FilterableColumn[];

  $: isOnlyRow = totalRows === 1;

  $: columnOptions = phaseColumns.map(c => ({value: c.field, label: c.label}));
  $: selectedColumnOption =
    columnOptions.find(o => o.value === condition.field) ?? null;

  $: selectedColumn =
    phaseColumns.find(c => c.field === condition.field) ?? null;
  $: operatorOptions = (selectedColumn?.operators ?? []).map(op => ({
    value: op,
    label: OPERATOR_LABELS[op] ?? op,
  }));
  $: selectedOperatorOption =
    operatorOptions.find(o => o.value === condition.operator) ?? null;

  const handleColumnSelect = (
    e: CustomEvent<{value: string; label: string}>
  ) => {
    const col = phaseColumns.find(c => c.field === e.detail.value);
    const preservedOp =
      condition.operator && col?.operators.includes(condition.operator)
        ? condition.operator
        : null;
    const newValue =
      preservedOp === 'between' ? (['', ''] as [string, string]) : null;
    reportingStore.updateConditionInGroup(group.id, condition.id, {
      field: e.detail.value,
      operator: preservedOp,
      value: newValue,
    });
  };

  const handleOperatorSelect = (
    e: CustomEvent<{value: string; label: string}>
  ) => {
    const op = e.detail.value;
    const newValue = op === 'between' ? (['', ''] as [string, string]) : null;
    reportingStore.updateConditionInGroup(group.id, condition.id, {
      operator: op,
      value: newValue,
    });
  };

  const handleValueChange = (v: string | [string, string]) => {
    reportingStore.updateConditionInGroup(group.id, condition.id, {value: v});
  };

  const handleRemove = () => {
    reportingStore.removeConditionFromGroup(group.id, condition.id);
  };
</script>

<div class="flex items-center gap-2">
  {#if rowIndex > 0}
    <span class="text-sm text-gray-400 w-5 shrink-0 text-right">or</span>
  {:else}
    <span class="w-5 shrink-0" />
  {/if}

  <!-- Column selector (phase-locked) -->
  <div class="flex-[2] min-w-0">
    <SelectInput
      placeholder="select one"
      options={columnOptions}
      value={selectedColumnOption}
      on:select={handleColumnSelect}
      data-testid="filter-column-select-{condition.id}"
    />
  </div>

  <!-- Operator selector -->
  <div class="flex-1 min-w-0">
    <SelectInput
      placeholder="Operator"
      options={operatorOptions}
      value={selectedOperatorOption}
      disabled={!condition.field}
      on:select={handleOperatorSelect}
      data-testid="filter-operator-select-{condition.id}"
    />
  </div>

  <!-- Value input -->
  <div class="flex-[2] min-w-0 flex items-center">
    {#if condition.operator}
      <FilterValueInput
        operator={condition.operator}
        columnType={selectedColumn?.type ?? null}
        value={condition.value}
        onchange={handleValueChange}
      />
    {:else}
      <div class="flex-1">
        <SelectInput placeholder="Value" options={[]} disabled />
      </div>
    {/if}
  </div>

  <!-- Trash — disabled when this is the only row; use the badge × to remove the whole group -->
  <IconButton
    icon="delete"
    size="sm"
    style="standard"
    disabled={isOnlyRow}
    on:click={handleRemove}
    data-testid="filter-condition-remove-{condition.id}"
  />
</div>
