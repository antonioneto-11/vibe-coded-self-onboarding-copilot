<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import {SearchInput} from 'Catalyst/components/SearchInput';
  import GroupListItem from 'Components/deals/campaignPerformanceTracker/GroupListItem.svelte';
  import {createEventDispatcher} from 'svelte';
  import {fetchGroupsForMove} from 'Utility/campaignPerformanceTracker';
  import {filterGroups} from 'Utility/cpt/moveToGroup';
  import type {GroupApiItem, MoveToGroupItem} from 'Utility/cpt/types';
  import {GroupStatuses} from 'Utility/cpt/types';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {alertStore} from 'Store/LocalAlertStore';

  const dispatch = createEventDispatcher<{
    creategroup: void;
    close: void;
  }>();

  export let open: boolean = false;
  export let dealId: string;
  export let validTestCategories: string[] = [];
  export let startDate: string;
  export let endDate: string;
  export let issuerId: string;

  export let onMove: (groupId: string) => Promise<void>;

  let groups: MoveToGroupItem[] = [];
  let searchText: string = '';
  let selectedGroupId: string | null = null;
  let isLoadingGroups: boolean = false;
  let isMoving: boolean = false;

  $: filteredGroups = filterGroups(groups, validTestCategories, searchText);
  $: hasSelectedGroup = selectedGroupId !== null;
  $: moveButtonDisabled = !hasSelectedGroup || isLoadingGroups || isMoving;

  // Clear selection when search text changes to prevent selecting a hidden group
  $: if (searchText !== undefined) {
    const selectedGroupStillVisible = filteredGroups.some(
      g => g.id === selectedGroupId
    );
    if (!selectedGroupStillVisible) {
      selectedGroupId = null;
    }
  }

  const loadGroups = async (): Promise<void> => {
    if (!dealId || !startDate || !endDate || !issuerId) return;

    isLoadingGroups = true;
    groups = [];
    try {
      const fetchedGroups = await fetchGroupsForMove(
        dealId,
        startDate,
        endDate,
        issuerId,
        GroupStatuses.ACTIVE
      );

      groups = fetchedGroups.map((group: GroupApiItem) => ({
        id: String(group.id),
        name: group.name,
        test_type: group.test_type,
        test_category: group.test_category,
      }));
    } catch (error) {
      alertStore.setError(error);
      groups = [];
    } finally {
      isLoadingGroups = false;
    }
  };

  const handleClose = (): void => {
    open = false;
    resetState();
    dispatch('close');
  };

  const handleCreateGroup = (): void => {
    dispatch('creategroup');
  };

  const handleMove = async (): Promise<void> => {
    if (hasSelectedGroup && selectedGroupId) {
      isMoving = true;
      try {
        await onMove(selectedGroupId);
      } finally {
        isMoving = false;
      }
    }
  };

  const handleSearchClear = (): void => {
    searchText = '';
  };

  const resetState = (): void => {
    searchText = '';
    selectedGroupId = null;
  };

  // Load groups whenever the modal opens
  $: if (open) {
    loadGroups();
  }

  // Reset state when modal is closed externally
  $: if (!open) {
    resetState();
  }
</script>

<Modal
  {open}
  size="md"
  title="Move to group"
  on:close={handleClose}
  data-testid="move-to-group-modal"
>
  <div slot="body" class="p-4 flex flex-col gap-4">
    <SearchInput
      bind:value={searchText}
      placeholder="Search groups by name or test type"
      inputTestId="move-to-group-search-input"
      on:clear={handleSearchClear}
    />

    <div
      class="max-h-[45vh] overflow-y-auto rounded-lg border border-gray-200"
      data-testid="group-list-container"
    >
      {#if isLoadingGroups}
        <div class="flex items-center justify-center py-8">
          <Spinner size="md" />
        </div>
      {:else if filteredGroups.length > 0}
        <div role="listbox" aria-label="Available groups">
          {#each filteredGroups as group (group.id)}
            <GroupListItem {group} bind:selectedGroupId />
          {/each}
        </div>
      {:else}
        <div
          class="flex items-center justify-center py-8 text-sm text-[#6F7171]"
          data-testid="no-groups-message"
        >
          No groups found
        </div>
      {/if}
    </div>
  </div>

  <svelte:fragment slot="footer">
    <Button
      label="Create new group"
      style="outlined"
      leadingIcon="add"
      on:click={handleCreateGroup}
      data-testid="create-new-group-button"
    />
    <Button
      label="Move"
      disabled={moveButtonDisabled}
      on:click={handleMove}
      data-testid="move-button"
    />
  </svelte:fragment>
</Modal>
