<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import CatalystApp from 'Catalyst/components/CatalystApp/CatalystApp.svelte';
  import {ConfirmationModal} from 'Catalyst/components/ConfirmationModal';
  import {Drawer} from 'Catalyst/components/Drawer';
  import {FilterCondition} from 'Catalyst/components/FilterBadge';
  import FilterBadge from 'Catalyst/components/FilterBadge/FilterBadge.svelte';
  import TabItem from 'Catalyst/components/TabItem/TabItem.svelte';
  import CreativeModal from 'Catalyst/components/Table/CellComponents/MediaCell/CreativeModal.svelte';
  import Tabs from 'Catalyst/components/Tabs/Tabs.svelte';
  import AgGridServerSideTable from 'Components/AgGridTable/AgGridServerSideTable.svelte';
  import FilterRow from 'Components/AgGridTable/FilterRow.svelte';
  import RangesDropdown from 'Components/Common/RangesDropdown/RangesDropdown.svelte';
  import ArchiveGroupModal from 'Components/deals/campaignPerformanceTracker/ArchiveGroupModal.svelte';
  import CompareCard from 'Components/deals/campaignPerformanceTracker/Compare/CompareCard.svelte';
  import CreateGroupModal from 'Components/deals/campaignPerformanceTracker/CreateGroupModal.svelte';
  import EmptyTableState from 'Components/deals/campaignPerformanceTracker/groupedCampaigns/EmptyTableState.svelte';
  import FloatingActionBar from 'Components/deals/campaignPerformanceTracker/groupedCampaigns/FloatingActionBar.svelte';
  import ImportCampaignModal from 'Components/deals/campaignPerformanceTracker/ImportCampaignModal.svelte';
  import MoveToGroupModal from 'Components/deals/campaignPerformanceTracker/MoveToGroupModal.svelte';
  import ToastNotification from 'Components/ToastNotification.svelte';
  import {
    archiveGroupModalStore,
    unarchiveGroupModalStore,
  } from 'Store/deals/cpt/archiveGroupModalStore';
  import {editGroupModalStore} from 'Store/deals/cpt/editGroupModalStore';
  import {creativeModalStore} from 'Store/deals/cpt/creativeModalStore';
  import {
    cptFiltersStore,
    hasMandatoryFilters,
  } from 'Store/deals/cpt/filtersStore';
  import {importCampaignFlowStore} from 'Store/deals/cpt/importCampaignFlowStore';
  import {alertStore} from 'Store/LocalAlertStore';
  import {onDestroy, onMount} from 'svelte';
  import type {ServerSideTableConfig} from 'Utility/agGridTable/serverSideConfig';
  import {createTableFiltersStore} from 'Utility/agGridTable/tabFilters';
  import {
    archiveGroup,
    datesRanges,
    defaultRange,
    deleteCampaignGroups,
    getIssuers,
    getUpdatedSelectedIssuerId,
    mapPresetKeyToBackend,
    moveCampaignGroups,
    resolveDateRangeFromDates,
    unarchiveGroup,
    type IssuerOption,
  } from 'Utility/campaignPerformanceTracker';
  import {
    createGroupedCampaignsDatasource,
    fullColumnDefs,
    groupActionsRefreshStore,
    groupedCampaignsAutoGroupColumnDef,
    groupedCampaignsGroupRowRendererParams,
    groupedCampaignsFilterOptions,
    groupedCampaignsFilters,
    minimalColumnDefs,
    tableTabMap,
  } from 'Utility/cpt/groupedCampaigns';
  import {
    getSelectedRowIds,
    getSelectedTestCategories,
  } from 'Utility/cpt/selectionHelpers';
  import {
    updatePlatformFilterOptions,
    validatePlatformFilterValues,
  } from 'Utility/cpt/platformHelpers';
  import {
    ImportCampaignFlowStep,
    type CampaignRowData,
    type SelectedCampaignRow,
  } from 'Utility/cpt/types';
  import {getDealIdFromUrl} from 'Utility/url';
  import ReportsTabContent from 'Components/deals/campaignPerformanceTracker/reports/ReportsTabContent.svelte';

  export let cptReportsEnabled: boolean = true;

  const dealId = getDealIdFromUrl();

  // Track current tab selection (separate from status)
  let currentTab: 'active' | 'archived' | 'reports' = 'active';

  // Reports tab shared issuer list (passed to ReportsTabContent via bind)
  let reportsIssuersList: IssuerOption[] = [];
  let reportsTabRef: ReportsTabContent;

  let filterOptions = groupedCampaignsFilterOptions;

  let buttonLabel: string = defaultRange.label;
  let menuOpen: boolean = false;
  let issuersList: IssuerOption[] = [];
  let isDisplayingAdditionalColumns = false;
  let isValidatingIssuers = false;
  let issuerAbortController: AbortController | null = null;
  let isLoadingIssuers = false;
  let platformAbortController: AbortController | null = null;
  let tableReady = false;

  let tableRef: AgGridServerSideTable;
  let refreshUnsub: (() => void) | null = null;

  let displayActionBar: boolean = false;
  let moveToGroupModalOpen: boolean = false;
  let showRemoveConfirmation: boolean = false;
  let selectedRowIds: number[] = [];
  let selectedTestCategories: string[] = [];
  let showCreateAsGroupModal: boolean = false;
  let selectedCampaignsData: Array<SelectedCampaignRow> = [];
  let returnToMoveModal: boolean = false;
  let filtersStore = createTableFiltersStore();
  let previousFiltersState: string | null = null;

  let datasource: ReturnType<typeof createGroupedCampaignsDatasource> | null =
    null;
  let compareDrawerHidden: boolean = true;
  let campaignsToCompare: CampaignRowData[] = [];

  const serverSideConfig: Partial<ServerSideTableConfig> = {
    cacheBlockSize: 20,
    maxBlocksInCache: 20,
    maxConcurrentDatasourceRequests: 1,
    blockLoadDebounceMillis: 300,
  };

  const toggleAdditionalColumns = () => {
    isDisplayingAdditionalColumns = !isDisplayingAdditionalColumns;
  };

  const handleRangeSelected = async (event: CustomEvent): Promise<void> => {
    const {startDate, endDate} = event.detail;
    if (
      startDate === $cptFiltersStore.startDate &&
      endDate === $cptFiltersStore.endDate
    )
      return;
    isLoadingIssuers = true;
    isValidatingIssuers = true;

    issuerAbortController?.abort();
    issuerAbortController = new AbortController();

    cptFiltersStore.setDateRange(startDate, endDate);

    try {
      const updatedIssuersList = await getIssuers(
        dealId,
        startDate,
        endDate,
        issuerAbortController.signal
      );

      const updatedIssuerId = getUpdatedSelectedIssuerId(
        $cptFiltersStore.issuerId,
        updatedIssuersList
      );
      cptFiltersStore.setIssuerId(updatedIssuerId);
      issuersList = updatedIssuersList;
      isValidatingIssuers = false;
      isLoadingIssuers = false;
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }
      console.error(error);
      issuersList = [];
      cptFiltersStore.setIssuerId(null);
      isValidatingIssuers = false;
      isLoadingIssuers = false;
    }
  };

  const handleIssuerAddOption = (
    event: CustomEvent<{
      filter: string;
      value: string;
      condition: FilterCondition;
    }>
  ) => {
    // cptFiltersStore expects string | null
    cptFiltersStore.setIssuerId(event.detail.value);
  };

  const onSelectionChanged = () => {
    const api = tableRef?.getApi();
    if (!api) return;

    selectedRowIds = getSelectedRowIds(api);
    selectedTestCategories = getSelectedTestCategories(api, selectedRowIds);
  };

  const resetTableSelection = () => {
    const api = tableRef?.getApi();
    if (api) {
      api.deselectAll();
    }
    selectedRowIds = [];
    selectedTestCategories = [];
    displayActionBar = false;
  };

  const handleRefreshTable = () => {
    if (!tableRef) return;

    tableRef.refreshServerSide(null, true);
    resetTableSelection();
    returnToMoveModal = false;
  };

  const handleOpenImportModal = () => {
    const issuerId = $cptFiltersStore.issuerId;
    const issuerLabel =
      issuersList.find(issuer => issuer.key === issuerId)?.label ?? null;
    importCampaignFlowStore.openImportModal(issuerId, issuerLabel);
    showCreateAsGroupModal = false;
  };

  const handleOpenMoveToGroupModal = () => {
    onSelectionChanged();

    moveToGroupModalOpen = true;
  };

  const handleRemoveClick = () => {
    showRemoveConfirmation = true;
  };

  const handleCloseRemoveConfirmation = () => {
    showRemoveConfirmation = false;
  };

  const getSelectedCampaignsData = () => {
    const selectionState = tableRef.getServerSideSelectionState();
    const selectedNodes = selectionState.toggledNodes || [];

    // Extract campaign_group_ids from selected nodes, filtering out NaN values
    const campaignGroupIds: number[] = selectedNodes
      .map((node: string) => parseInt(node, 10))
      .filter((id): id is number => !isNaN(id));

    return campaignGroupIds.map(campaignGroupId => {
      const node = tableRef.getRowNodeById(campaignGroupId);

      return {
        campaignGroupId,
        testCategory: node?.data?.test_category,
        // entity_value contains the original database value (AD_NAME_PLATFORM for ad_name)
        // which is required for creating new campaign groups that will join correctly
        entityValue: node?.data?.entity_value,
        groupEntityValue: node?.data?.group_entity_value, // Display value (for reference)
      };
    });
  };

  const handleOpenCreateAsGroupModal = async () => {
    selectedCampaignsData = getSelectedCampaignsData();
    // If coming from MoveToGroupModal, close it and set flag to return later
    if (moveToGroupModalOpen) {
      returnToMoveModal = true;
      moveToGroupModalOpen = false;
    }
    showCreateAsGroupModal = true;
  };

  const handleCloseCreateAsGroupModal = () => {
    showCreateAsGroupModal = false;
    if (returnToMoveModal) {
      returnToMoveModal = false;
      moveToGroupModalOpen = true;
    }
  };

  const handleConfirmRemove = async () => {
    const api = tableRef?.getApi();
    if (!api) {
      showRemoveConfirmation = false;
      return;
    }

    try {
      const campaignGroupIds = getSelectedRowIds(api);

      if (campaignGroupIds.length === 0) {
        alertStore.setAlert({
          message: 'No items selected for removal',
          type: 'danger',
        });
        showRemoveConfirmation = false;
        return;
      }

      await deleteCampaignGroups(dealId, campaignGroupIds);

      alertStore.setAlert({
        message: `${campaignGroupIds.length} item${
          campaignGroupIds.length > 1 ? 's have' : ' has'
        } been removed successfully`,
        type: 'success',
      });

      // Refresh the table after successful deletion
      handleRefreshTable();
      showRemoveConfirmation = false;
    } catch (error) {
      alertStore.setError(error);
      showRemoveConfirmation = false;
    }
  };

  $: archiveGroupModalOpen = $archiveGroupModalStore.open;
  $: archiveGroupId = $archiveGroupModalStore.groupId;

  const handleArchiveGroup = async (winnerId: number): Promise<void> => {
    if (!archiveGroupId) return;

    try {
      await archiveGroup(dealId, archiveGroupId, winnerId);
      alertStore.setAlert({
        message: 'Group archived successfully',
        type: 'success',
      });
      archiveGroupModalStore.close();
      groupActionsRefreshStore.update(n => n + 1);
    } catch (error) {
      alertStore.setError(error);
      archiveGroupModalStore.close();
    }
  };

  const handleCloseArchiveModal = (): void => {
    archiveGroupModalStore.close();
  };

  $: unarchiveGroupModalOpen = $unarchiveGroupModalStore.open;
  $: unarchiveGroupId = $unarchiveGroupModalStore.groupId;

  const handleConfirmUnarchive = async (): Promise<void> => {
    if (!unarchiveGroupId) return;

    try {
      await unarchiveGroup(dealId, unarchiveGroupId);
      alertStore.setAlert({
        message: 'Group unarchived successfully',
        type: 'success',
      });
      unarchiveGroupModalStore.close();
      groupActionsRefreshStore.update(n => n + 1);
    } catch (error) {
      alertStore.setError(error);
      unarchiveGroupModalStore.close();
    }
  };

  const handleCloseUnarchiveModal = (): void => {
    unarchiveGroupModalStore.close();
  };

  $: editGroupModalOpen = $editGroupModalStore.open;

  const handleCloseEditModal = (): void => {
    editGroupModalStore.close();
  };

  const handleEditGroupRefresh = (): void => {
    editGroupModalStore.close();
    groupActionsRefreshStore.update(n => n + 1);
  };

  const handleGroupModalRefresh = (): void => {
    if (editGroupModalOpen) {
      handleEditGroupRefresh();
    } else {
      handleRefreshTable();
    }
  };

  const handleGroupModalClose = (): void => {
    if (editGroupModalOpen) {
      handleCloseEditModal();
    } else {
      handleCloseCreateAsGroupModal();
    }
  };

  const handleMoveToGroup = async (groupId: string): Promise<void> => {
    const targetGroupId = Number.parseInt(groupId, 10);

    if (Number.isNaN(targetGroupId)) {
      alertStore.setAlert({
        message: 'Invalid group selected',
        type: 'danger',
      });
      return;
    }

    try {
      if (selectedRowIds.length === 0) {
        alertStore.setAlert({
          message: 'No items selected for move',
          type: 'danger',
        });
        moveToGroupModalOpen = false;
        return;
      }

      await moveCampaignGroups(dealId, selectedRowIds, targetGroupId);

      alertStore.setAlert({
        message: `${selectedRowIds.length} item${
          selectedRowIds.length > 1 ? 's have' : ' has'
        } been moved successfully`,
        type: 'success',
      });

      // Close modal and refresh the table after successful move
      moveToGroupModalOpen = false;
      handleRefreshTable();
    } catch (error) {
      alertStore.setError(error);
      moveToGroupModalOpen = false;
    }
  };

  const switchTab = (tab: string) => {
    if (tab === 'reports') {
      if (issuersList.length > 0) {
        reportsIssuersList = [...issuersList];
      }
      currentTab = 'reports';
    } else if (tab === 'active' || tab === 'archived') {
      if (reportsIssuersList.length > 0) {
        issuersList = [...reportsIssuersList];
      }
      buttonLabel = resolveDateRangeFromDates(
        $cptFiltersStore.startDate,
        $cptFiltersStore.endDate
      ).label;
      currentTab = tab;
      cptFiltersStore.setStatus(tab);
    }
  };

  const handleOpenCompareDrawer = () => {
    const api = tableRef?.getApi();
    if (!api) return;

    campaignsToCompare = getSelectedRowIds(api)
      .map(id => api.getRowNode(String(id))?.data as CampaignRowData)
      .filter(Boolean);
    compareDrawerHidden = false;
  };

  const handleCloseCompareDrawer = () => {
    compareDrawerHidden = true;
  };

  const updatePlatformOptions = async (
    startDate: string,
    endDate: string,
    issuerId: string | null
  ) => {
    platformAbortController?.abort();
    platformAbortController = new AbortController();
    const currentController = platformAbortController;

    try {
      const result = await updatePlatformFilterOptions(
        dealId,
        startDate,
        endDate,
        issuerId,
        filterOptions,
        currentController
      );

      // If result is null, the request was aborted and we should not update
      if (result !== null && !currentController.signal.aborted) {
        filterOptions = result;

        // Validate and clear invalid platform filter values
        const validPlatforms = result.platform
          ? result.platform.map(p => p.key)
          : [];

        if (validPlatforms.length > 0) {
          const validatedFilters = validatePlatformFilterValues(
            $filtersStore?.['groupedCampaigns'] || [],
            validPlatforms
          );

          // Only update if filters changed (invalid values were removed)
          if (
            JSON.stringify(validatedFilters) !==
            JSON.stringify($filtersStore?.['groupedCampaigns'] || [])
          ) {
            filtersStore.set({
              ...$filtersStore,
              groupedCampaigns: validatedFilters,
            });
          }
        } else {
          // If no valid platforms, remove all platform filter conditions
          const currentFiltersFromStore =
            $filtersStore?.['groupedCampaigns'] || [];
          const filtersWithoutPlatform = currentFiltersFromStore.filter(
            f => f.filter.value !== 'platform'
          );
          if (
            filtersWithoutPlatform.length !== currentFiltersFromStore.length
          ) {
            filtersStore.set({
              ...$filtersStore,
              groupedCampaigns: filtersWithoutPlatform,
            });
          }
        }
      }
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError')) {
        console.error('Failed to update platform options:', error);
      }
    }
  };

  onMount(async () => {
    try {
      issuersList = await getIssuers(
        dealId,
        $cptFiltersStore.startDate,
        $cptFiltersStore.endDate
      );
    } catch (error) {
      console.error(error);
      issuersList = [];
    }
  });

  onDestroy(() => {
    issuerAbortController?.abort();
    platformAbortController?.abort();
    importCampaignFlowStore.reset();
    archiveGroupModalStore.close();
    unarchiveGroupModalStore.close();
    editGroupModalStore.close();
    cptFiltersStore.reset();
    refreshUnsub?.();
    refreshUnsub = null;
  });

  $: dateButtonLabel = `Date Range: ${buttonLabel}`;
  $: issuerFilterPending = !$cptFiltersStore.issuerId;
  $: mandatoryFiltersSelected = $hasMandatoryFilters && !isValidatingIssuers;
  $: currentColumnDefs = isDisplayingAdditionalColumns
    ? fullColumnDefs
    : minimalColumnDefs;

  // Update platform options when issuer or date range changes
  // Using derived values to ensure reactivity
  $: currentStartDate = $cptFiltersStore.startDate;
  $: currentEndDate = $cptFiltersStore.endDate;
  $: currentIssuerId = $cptFiltersStore.issuerId;

  // This reactive statement will re-run when any of these values change
  $: if (currentStartDate && currentEndDate) {
    // Access currentIssuerId to ensure reactivity when issuer changes
    void currentIssuerId;
    // Call async function without await (fire and forget)
    updatePlatformOptions(
      currentStartDate,
      currentEndDate,
      currentIssuerId
    ).catch(error => {
      if (!(error instanceof Error && error.name === 'AbortError')) {
        console.error('Failed to update platform options:', error);
      }
    });
  }

  $: filtersWithConditions = ($filtersStore?.['groupedCampaigns'] || []).filter(
    filter => filter.conditions.length > 0
  );

  // Recreate datasource when any filter actually changes
  $: {
    const datasourceParams = {
      dealId,
      startDate: $cptFiltersStore.startDate,
      endDate: $cptFiltersStore.endDate,
      issuerId: $cptFiltersStore.issuerId || '',
      status: tableTabMap[$cptFiltersStore.status] as string,
      optionalFilters: filtersWithConditions,
    };

    // Serialize to detect actual value changes
    const currentState = JSON.stringify(datasourceParams);
    const stateChanged = currentState !== previousFiltersState;

    if (mandatoryFiltersSelected && stateChanged) {
      resetTableSelection();

      previousFiltersState = currentState;
      datasource = createGroupedCampaignsDatasource(datasourceParams);
    } else if (!mandatoryFiltersSelected) {
      previousFiltersState = null;
      resetTableSelection();
      datasource = null;
    }
  }

  $: tabItems = [
    {
      key: 'active',
      title: 'Active Tests',
      selected: currentTab === 'active' && $cptFiltersStore.status === 'active',
    },
    {
      key: 'archived',
      title: 'Archived Tests',
      selected:
        currentTab === 'archived' && $cptFiltersStore.status === 'archived',
    },
    ...(cptReportsEnabled
      ? [
          {
            key: 'reports',
            title: 'Reporting',
            selected: currentTab === 'reports',
          },
        ]
      : []),
  ];

  // Reports tab should always be enabled - users can switch to it to configure filters
  // Only the Apply/Run Report buttons are disabled until mandatory filters are selected

  $: isArchivedView = $cptFiltersStore.status === 'archived';

  // Compute checkedValues for FilterBadge to show selected issuer
  $: activeArchivedIssuerCheckedValues = $cptFiltersStore.issuerId
    ? [String($cptFiltersStore.issuerId)]
    : [];

  // Refresh the server-side table when a group action requests it (e.g., archive)
  $: {
    if (!refreshUnsub) {
      refreshUnsub = groupActionsRefreshStore.subscribe(value => {
        // Skip initial 0
        if (!value) return;
        tableRef?.refreshServerSide(undefined, true);
      });
    }
  }
</script>

<CatalystApp>
  <div class="flex justify-between mb-2">
    <div data-testid="tabs-container">
      <Tabs>
        {#each tabItems as tabItem}
          <TabItem
            title={tabItem.title}
            selected={tabItem.selected}
            on:click={() => switchTab(tabItem.key)}
          />
        {/each}
      </Tabs>
    </div>
    {#if currentTab !== 'reports'}
      <Button
        label="Import campaigns"
        on:click={handleOpenImportModal}
        data-testid="import-campaigns-button"
      />
    {/if}
  </div>

  <div class="relative flex flex-col gap-4 h-[80vh]">
    {#if cptReportsEnabled}
      <div
        class="min-h-0 min-w-0 flex-1 flex-col gap-4"
        style:display={currentTab === 'reports' ? 'flex' : 'none'}
      >
        <ReportsTabContent
          bind:this={reportsTabRef}
          {dealId}
          bind:issuersList={reportsIssuersList}
        />
      </div>
    {/if}

    <div
      class="min-h-0 min-w-0 flex-1 flex-col gap-4"
      style:display={currentTab !== 'reports' ? 'flex' : 'none'}
      data-testid="active-archived-content"
    >
      <!-- Active/Archived Tabs Content -->
      <div class="flex flex-row gap-2 items-center flex-wrap">
        <RangesDropdown
          {datesRanges}
          {defaultRange}
          bind:menuOpen
          bind:buttonLabel
          placement="bottom-start"
          on:rangeSelected={handleRangeSelected}
        >
          <div slot="trigger" class="md:whitespace-nowrap">
            <button data-testid="date-range-filter-button">
              <Badge
                label={dateButtonLabel}
                leadingIcon
                size="sm"
                customLeadingIconGlyph="filter_list"
                semantic="brand"
              />
            </button>
          </div>
        </RangesDropdown>
        <FilterBadge
          filter={{
            value: 'issuer',
            label: 'Issuer',
          }}
          bind:pending={issuerFilterPending}
          multiple={false}
          trailingIcon={false}
          bind:filterAvailableValues={issuersList}
          checkedValues={activeArchivedIssuerCheckedValues}
          on:addOption={handleIssuerAddOption}
          fitContent
          searchable
          ping={issuerFilterPending}
        />
        <div class="md:whitespace-nowrap">
          <button
            data-testid="columns-filter-button"
            on:click={toggleAdditionalColumns}
          >
            <Badge
              label={isDisplayingAdditionalColumns
                ? 'Show Essential Columns'
                : 'Show All Columns'}
              leadingIcon
              customLeadingIconGlyph="filter_list"
              size="sm"
              semantic="brand"
            />
          </button>
        </div>
        <FilterRow
          filterKey="groupedCampaigns"
          filters={groupedCampaignsFilters}
          bind:filterOptions
          bind:filtersStore
          fullWidth={false}
          disabled={!mandatoryFiltersSelected}
        />
      </div>

      {#if mandatoryFiltersSelected && datasource}
        {#key $cptFiltersStore}
          <AgGridServerSideTable
            bind:this={tableRef}
            columnDefs={currentColumnDefs}
            {datasource}
            {serverSideConfig}
            enableRowGrouping
            autoGroupColumnDef={groupedCampaignsAutoGroupColumnDef}
            groupRowRendererParams={groupedCampaignsGroupRowRendererParams}
            multiRowSelection
            disableHeaderCheckbox
            expandGroupsOnScroll
            getRowId={params => {
              // For campaign rows (leaf rows with campaign_group_id)
              if (params.data.campaign_group_id) {
                return String(params.data.campaign_group_id);
              }
              // Fallback (should not happen, but ensures we always return a string)
              return `row_${Math.random()}`;
            }}
            on:gridReady={() => {
              tableReady = true;
            }}
            on:rowSelected={() => {
              onSelectionChanged();

              const selectionState = tableRef.getServerSideSelectionState();

              displayActionBar = selectionState.toggledNodes.length > 0;
            }}
          />
        {/key}
      {:else}
        <EmptyTableState bind:isLoadingIssuers />
      {/if}
    </div>
  </div>

  <FloatingActionBar
    bind:show={displayActionBar}
    {selectedRowIds}
    {selectedTestCategories}
    {isArchivedView}
    on:createGroup={handleOpenCreateAsGroupModal}
    on:moveToGroup={handleOpenMoveToGroupModal}
    on:remove={handleRemoveClick}
    on:compare={handleOpenCompareDrawer}
  />
  <MoveToGroupModal
    bind:open={moveToGroupModalOpen}
    {dealId}
    validTestCategories={selectedTestCategories}
    startDate={$cptFiltersStore.startDate}
    endDate={$cptFiltersStore.endDate}
    issuerId={$cptFiltersStore.issuerId || ''}
    onMove={handleMoveToGroup}
    on:creategroup={handleOpenCreateAsGroupModal}
  />

  {#if archiveGroupModalOpen && archiveGroupId !== null && $cptFiltersStore.issuerId !== null}
    <ArchiveGroupModal
      bind:open={archiveGroupModalOpen}
      {dealId}
      groupId={archiveGroupId}
      startDate={$cptFiltersStore.startDate}
      endDate={$cptFiltersStore.endDate}
      issuerId={$cptFiltersStore.issuerId}
      onArchive={handleArchiveGroup}
      on:close={handleCloseArchiveModal}
    />
  {/if}

  {#if $importCampaignFlowStore.step !== ImportCampaignFlowStep.CLOSED}
    <ImportCampaignModal
      {dealId}
      open={$importCampaignFlowStore.step ===
        ImportCampaignFlowStep.IMPORT_MODAL}
      on:refreshtable={handleRefreshTable}
    />
  {/if}
  {#if unarchiveGroupModalOpen && unarchiveGroupId !== null}
    <ConfirmationModal
      bind:open={unarchiveGroupModalOpen}
      title="Unarchive Group"
      message="Are you sure you would like to unarchive this group? The winner designation will be cleared."
      confirmButtonLabel="Unarchive"
      cancelButtonLabel="Cancel"
      onConfirm={handleConfirmUnarchive}
      onClose={handleCloseUnarchiveModal}
      data-testid="cpt-unarchive-confirmation-modal"
    />
  {/if}
  <CreateGroupModal
    {dealId}
    bind:selectedCampaignsData
    editGroupData={editGroupModalOpen ? $editGroupModalStore : null}
    open={$importCampaignFlowStore.step ===
      ImportCampaignFlowStep.CREATE_GROUP_MODAL ||
      showCreateAsGroupModal ||
      editGroupModalOpen}
    on:refreshtable={handleGroupModalRefresh}
    on:close={handleGroupModalClose}
  />
  <ConfirmationModal
    bind:open={showRemoveConfirmation}
    title="Remove Items"
    message="Are you sure you would like to remove the selected items?"
    confirmButtonLabel="Remove"
    cancelButtonLabel="Cancel"
    onConfirm={handleConfirmRemove}
    onClose={handleCloseRemoveConfirmation}
    data-testid="cpt-remove-confirmation-modal"
  />
  <CreativeModal
    bind:open={$creativeModalStore.open}
    imageUrl={$creativeModalStore.imageUrl}
    campaignName={$creativeModalStore.campaignName}
  />
  <ToastNotification />

  <Drawer
    bind:hidden={compareDrawerHidden}
    placement="bottom"
    on:close={handleCloseCompareDrawer}
  >
    <svelte:fragment slot="header">
      <h2 class="text-lg font-semibold text-gray-900">Compare</h2>
    </svelte:fragment>

    <div
      class="p-4 md:p-6 flex flex-wrap gap-4 md:gap-6 overflow-y-auto justify-center md:justify-start"
    >
      {#each campaignsToCompare as campaign (campaign.campaign_group_id)}
        <CompareCard {campaign} />
      {/each}
    </div>
  </Drawer>
</CatalystApp>
