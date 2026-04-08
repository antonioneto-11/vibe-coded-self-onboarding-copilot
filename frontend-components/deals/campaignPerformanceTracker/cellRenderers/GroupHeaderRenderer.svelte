<script lang="ts">
  import Badge from 'Catalyst/components/Badge/Badge.svelte';
  import IconButton from 'Catalyst/components/IconButton/IconButton.svelte';
  import Menu from 'Catalyst/components/Menu/Menu.svelte';
  import MenuItemDefault from 'Catalyst/components/MenuItemDefault/MenuItemDefault.svelte';
  import {
    archiveGroupModalStore,
    unarchiveGroupModalStore,
  } from 'Store/deals/cpt/archiveGroupModalStore';
  import {editGroupModalStore} from 'Store/deals/cpt/editGroupModalStore';
  import {
    getTestCategoryLabel,
    getTestTypeLabel,
  } from 'Utility/campaignPerformanceTracker';
  import {groupActionsActiveStore} from 'Utility/cpt/groupedCampaigns';
  import {GroupStatuses} from 'Utility/cpt/types';
  import {accessibilityClick} from 'Utility/element/accessibilityClick';
  import {humanShortDateLocal} from 'Utility/formatters/dates';

  export let groupId: number | null = null;
  export let groupName: string = '';
  export let testCategory: string = '';
  export let startDate: string = '';
  export let endDate: string = '';
  export let testType: string = '';
  export let status: string = '';
  export let hypothesis: string = '';

  let containerElement: HTMLDivElement;

  const handleOpenDropdown = (event: Event): void => {
    event.stopPropagation();
    event.preventDefault();

    if (!groupId) return;
    groupActionsActiveStore.set(groupId);
  };

  const handleOpenArchiveModal = (): void => {
    if (!groupId || !groupName) return;
    archiveGroupModalStore.open(groupId, groupName);
  };

  const handleUnarchive = (): void => {
    if (!groupId) return;
    unarchiveGroupModalStore.open(groupId);
  };

  const handleOpenEditModal = (): void => {
    if (!groupId) return;
    editGroupModalStore.open(
      groupId,
      groupName,
      testType,
      hypothesis,
      startDate,
      endDate
    );
  };
</script>

{#if groupName && startDate && endDate && testType}
  <div
    bind:this={containerElement}
    class="renderer-container flex items-center justify-between w-full"
  >
    <div>
      <span class="font-semibold text-[#677893] text-[12px]">{groupName}</span>
      <span class="text-[#677893] mx-2">•</span>
      <span class="font-semibold text-[#677893] text-[12px]"
        >{getTestCategoryLabel(testCategory)}</span
      >
      <span class="text-[#677893] mx-2">•</span>
      <span class="text-[#677893] text-[12px] font-medium"
        >{humanShortDateLocal(startDate)} - {humanShortDateLocal(endDate)}</span
      >
      <span class="text-[#677893] mx-2">•</span>
      <span class="text-[#677893] text-[12px] font-medium"
        >{getTestTypeLabel(testType)}</span
      >
      {#if status === GroupStatuses.ARCHIVED}
        <span class="text-[#677893] mx-2">•</span>
        <Badge label="Archived" semantic="warning" />
      {/if}
    </div>
    <div
      class="p-2"
      use:accessibilityClick={handleOpenDropdown}
      data-testid={`group-action-${groupId}`}
    >
      <IconButton icon="more_vert" />
      <Menu style="default" class="leading-none">
        <MenuItemDefault
          label={status === GroupStatuses.ARCHIVED
            ? 'Unarchive group'
            : 'Archive group'}
          leadingIcon={status === GroupStatuses.ARCHIVED
            ? 'unarchive'
            : 'move_to_inbox'}
          on:click={status === GroupStatuses.ARCHIVED
            ? handleUnarchive
            : handleOpenArchiveModal}
        />
        <MenuItemDefault
          label="Edit"
          leadingIcon="edit"
          on:click={handleOpenEditModal}
        />
      </Menu>
    </div>
  </div>
{/if}
