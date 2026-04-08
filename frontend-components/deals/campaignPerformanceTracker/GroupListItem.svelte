<script lang="ts">
  import {RadioButton} from 'Catalyst/components/RadioButton';
  import {getTestTypeLabel} from 'Utility/campaignPerformanceTracker';
  import type {MoveToGroupItem} from 'Utility/cpt/types';

  export let group: MoveToGroupItem;
  export let selectedGroupId: string | null = null;

  $: testTypeLabel = getTestTypeLabel(group.test_type);

  const handleClick = () => {
    selectedGroupId = group.id;
  };

  const handleKeydown = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleClick();
    }
  };
</script>

<div
  class="flex items-center gap-3 px-4 py-3 border-b last:border-b-0 hover:bg-gray-50 cursor-pointer"
  data-testid="group-list-item"
  on:click={handleClick}
  on:keydown={handleKeydown}
  role="option"
  aria-selected={selectedGroupId === group.id}
  tabindex="0"
>
  <RadioButton
    name="move-to-group-selection"
    value={group.id}
    bind:group={selectedGroupId}
    on:change
    data-testid="group-radio-button"
  />
  <div class="flex-1 min-w-0">
    <div class="truncate font-medium text-gray-900" data-testid="group-name">
      {group.name}
    </div>
    <div class="text-xs text-gray-500 truncate" data-testid="group-test-type">
      {testTypeLabel}
    </div>
  </div>
</div>
