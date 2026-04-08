<script lang="ts">
  import {scale, fly} from 'svelte/transition';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {Badge} from 'Catalyst/components/Badge';
  import Menu from 'Catalyst/components/Menu/Menu.svelte';
  import MenuItemDefault from 'Catalyst/components/MenuItemDefault/MenuItemDefault.svelte';
  import {
    reportingStore,
    metadataStore,
    activeGroupIdStore,
  } from 'Store/deals/cpt/reportingStore';
  import {isConditionComplete, OPERATOR_LABELS} from 'Utility/cpt/types';
  import type {FilterGroup} from 'Utility/cpt/types';

  $: whereColumns =
    $metadataStore?.filterable_columns.filter(c => c.phase === 'where') ?? [];

  $: havingColumns =
    $metadataStore?.filterable_columns.filter(c => c.phase === 'having') ?? [];

  $: appliedGroups = $reportingStore.filterConfig.filterGroups;

  let menuOpen = false;

  const handleColumnSelect = (phase: 'where' | 'having', field: string) => {
    reportingStore.addFilterGroup(phase, field);
    menuOpen = false;
  };

  const getBadgeLabel = (group: FilterGroup): string => {
    const columns = $metadataStore?.filterable_columns ?? [];
    const [first, ...rest] = group.conditions;

    if (!first) return 'Filter';

    const colLabel =
      columns.find(c => c.field === first.field)?.label ??
      first.field ??
      'Filter';

    let label = colLabel;
    if (isConditionComplete(first) && first.operator) {
      const opLabel = OPERATOR_LABELS[first.operator] ?? first.operator;
      const noValueOp =
        first.operator === 'is_null' || first.operator === 'is_not_null';
      const valueStr = noValueOp
        ? ''
        : Array.isArray(first.value)
          ? ` ${first.value.join(' and ')}`
          : ` ${String(first.value ?? '')}`;
      label = `${colLabel} ${opLabel}${valueStr}`;
    }

    if (rest.length > 0) {
      label += ` +${rest.length}`;
    }

    return label;
  };

  const isGroupComplete = (group: FilterGroup): boolean =>
    group.conditions.every(c => isConditionComplete(c));

  const handleBadgeClick = (groupId: string) => {
    const isAlreadyActive = $activeGroupIdStore === groupId;
    reportingStore.setActiveGroupId(isAlreadyActive ? null : groupId);
  };

  const handleBadgeRemove = (e: MouseEvent, groupId: string) => {
    e.stopPropagation();
    reportingStore.removeFilterGroup(groupId);
  };
</script>

{#each appliedGroups as group (group.id)}
  {@const isOpen = $activeGroupIdStore === group.id}
  {@const isComplete = isGroupComplete(group)}
  <div in:scale={{duration: 150, start: 0.8}} out:fly={{x: -20, duration: 150}}>
    <button
      type="button"
      class="flex w-max"
      on:click={() => handleBadgeClick(group.id)}
      data-testid="filter-group-badge-{group.id}"
    >
      <Badge
        label={getBadgeLabel(group)}
        size="sm"
        semantic={isComplete ? 'brand' : 'warning'}
        onClose={e => handleBadgeRemove(e, group.id)}
        ping={!isComplete}
        class={isOpen
          ? isComplete
            ? 'outline outline-1 outline-[var(--palettes-brand-color-500)]'
            : 'outline outline-1 outline-[var(--palettes-warning-500)]'
          : ''}
      />
    </button>
  </div>
{/each}

<Button
  class="filter-button"
  style="tonal"
  label="Add Filter"
  labelClass={{class: 'hidden md:inline w-max'}}
  leadingIcon="add"
  size="xs"
  on:click={() => (menuOpen = !menuOpen)}
  data-testid="add-filter-button-flexible-filter-bar"
/>
<Menu bind:open={menuOpen}>
  <MenuItemDefault label="Dimensions" trailingIcon="chevron_right" />
  <Menu placement="right-start" trigger="hover" scrollable>
    {#each whereColumns as col (col.field)}
      <MenuItemDefault
        label={col.label}
        on:click={() => handleColumnSelect('where', col.field)}
      />
    {/each}
  </Menu>

  <MenuItemDefault label="Metrics" trailingIcon="chevron_right" />
  <Menu placement="right-start" trigger="hover" scrollable>
    {#each havingColumns as col (col.field)}
      <MenuItemDefault
        label={col.label}
        on:click={() => handleColumnSelect('having', col.field)}
      />
    {/each}
  </Menu>
</Menu>
