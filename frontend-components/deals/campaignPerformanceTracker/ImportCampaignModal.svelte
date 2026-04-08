<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {FilterCondition} from 'Catalyst/components/FilterBadge';
  import FilterBadge from 'Catalyst/components/FilterBadge/FilterBadge.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import Modal from 'Catalyst/components/Modal/Modal.svelte';
  import AgGridServerSideTable from 'Components/AgGridTable/AgGridServerSideTable.svelte';
  import RangesDropdown from 'Components/Common/RangesDropdown/RangesDropdown.svelte';
  import {debounce} from 'lodash';
  import {
    importCampaignFlowStore,
    filterKey as storeFilterKey,
    mandatoryFiltersSelected as storeMandatoryFiltersSelected,
  } from 'Store/deals/cpt/importCampaignFlowStore';
  import {alertStore} from 'Store/LocalAlertStore';
  import {createEventDispatcher, onDestroy, onMount, tick} from 'svelte';
  import {
    createCampaignGroups,
    creativeLevels,
    datesRanges,
    defaultRange,
  } from 'Utility/campaignPerformanceTracker';
  import {
    createImportCampaignsDatasource,
    getImportCampaignsColumnDefs,
    GROUPING_ENTITY_PLATFORM_COLUMNS,
    importCampaignsFilters,
  } from 'Utility/cpt/importCampaigns';
  import type {GroupingColumn, TestCategory} from 'Utility/cpt/types';
  import {ImportCampaignFlowStep} from 'Utility/cpt/types';
  import RotatingPlaceholderSearchInput from './RotatingPlaceholderSearchInput.svelte';
  import FilterRow from 'Components/AgGridTable/FilterRow.svelte';
  import {
    createTableFiltersStore,
    type FilterOptions,
  } from 'Utility/agGridTable/tabFilters';
  import {updatePlatformFilterOptions} from 'Utility/cpt/platformHelpers';

  const SEARCH_DEBOUNCE_MS = 400;

  const dispatch = createEventDispatcher();

  export let dealId: string;
  export let open: boolean = false;

  let importsTable: AgGridServerSideTable;
  let loading: boolean = false;
  let menuOpen: boolean = false;

  $: ({
    selectedIssuer,
    selectedIssuerLabel,
    selectedCreativeLevel,
    selectedRows,
    startDate,
    endDate,
    dateLabel,
    issuersList,
    isLoadingIssuers,
    searchText,
  } = $importCampaignFlowStore);

  // Initialize buttonLabel from store's dateLabel or default
  let buttonLabel: string = defaultRange.label;
  let filtersStore = createTableFiltersStore();
  let filterOptions: FilterOptions = {platform: []};
  let platformAbortController: AbortController | null = null;
  let importCampaignsFilterRow: FilterRow;
  // Sync buttonLabel when dateLabel changes (e.g., when returning from CreateGroupModal)
  $: if (dateLabel && dateLabel !== buttonLabel) {
    buttonLabel = dateLabel;
  }

  $: importButtonDisabled = selectedRows.length === 0 || !selectedCreativeLevel;
  $: dateButtonLabel = `Date Range: ${buttonLabel}`;
  $: creativeLevelFilterPending = !selectedCreativeLevel;
  $: issuerFilterPending = !selectedIssuer;

  $: issuerFilterValues = (() => {
    if (selectedIssuer && selectedIssuerLabel) {
      const exists = issuersList.some(i => i.key === selectedIssuer);
      if (!exists) {
        return [
          {key: selectedIssuer, label: selectedIssuerLabel},
          ...issuersList,
        ];
      }
    }
    return issuersList;
  })();

  $: currentColumnDefs = selectedCreativeLevel
    ? getImportCampaignsColumnDefs(selectedCreativeLevel as GroupingColumn)
    : getImportCampaignsColumnDefs('campaign_name');

  let lastFilterKey = '';
  let datasource: ReturnType<typeof createImportCampaignsDatasource> | null =
    null;

  // Reset local state only when closing completely (not transitioning to CreateGroupModal)
  $: if (
    !open &&
    $importCampaignFlowStore.step !== ImportCampaignFlowStep.CREATE_GROUP_MODAL
  ) {
    lastFilterKey = '';
    datasource = null;
  }

  $: importCampaignsOptionalFilters = (
    $filtersStore?.['importCampaigns'] || []
  ).filter(filter => filter.conditions.length > 0);

  $: combinedFilterKey = $storeFilterKey
    ? `${$storeFilterKey}-${JSON.stringify(importCampaignsOptionalFilters)}`
    : '';

  $: if (open && combinedFilterKey && combinedFilterKey !== lastFilterKey) {
    lastFilterKey = combinedFilterKey;
    datasource = createImportCampaignsDatasource({
      dealId,
      startDate,
      endDate,
      issuerId: selectedIssuer || '',
      groupingColumn:
        (selectedCreativeLevel as GroupingColumn) || 'campaign_name',
      searchText: searchText || undefined,
      optionalFilters: importCampaignsOptionalFilters,
    });
  } else if (!combinedFilterKey && lastFilterKey) {
    lastFilterKey = '';
    datasource = null;
  }

  const handleImportAsGroup = (): void => {
    flushPendingSearch();
    importCampaignFlowStore.transitionToCreateGroup();
  };

  const rowSelected = (event: CustomEvent): void => {
    const isSelected = event.detail.node.isSelected();
    const rowData = event.detail.node.data;

    // Use grouping_entity_platform for types that store value+platform, otherwise use grouping_value

    const valueToStore = GROUPING_ENTITY_PLATFORM_COLUMNS.includes(
      selectedCreativeLevel
    )
      ? rowData.grouping_entity_platform
      : rowData.grouping_value;

    if (isSelected) {
      importCampaignFlowStore.addSelectedRow(valueToStore);
    } else {
      importCampaignFlowStore.removeSelectedRow(valueToStore);
    }
  };

  const handleFirstDataRendered = (): void => {
    // Auto-size platform and spend columns to fit their content
    importsTable?.getApi()?.autoSizeColumns(['platform', 'spend']);

    // Re-select previously selected rows after data loads
    if (selectedRows.length > 0) {
      // When grouping by types that store value+platform, match by grouping_entity_platform

      const fieldToMatch = GROUPING_ENTITY_PLATFORM_COLUMNS.includes(
        selectedCreativeLevel
      )
        ? 'grouping_entity_platform'
        : 'grouping_value';
      importsTable?.selectRowsByFieldValue(fieldToMatch, selectedRows);
    }
  };

  const handleImport = async (): Promise<void> => {
    cancelPendingSearch();
    try {
      loading = true;
      const addedCampaignsCount = await createCampaignGroups(dealId, {
        group_id: null,
        entity_value_list: selectedRows,
        test_category: selectedCreativeLevel,
      });

      alertStore.setAlert({
        message: `${addedCampaignsCount} campaign${
          addedCampaignsCount > 1 ? 's have' : ' has'
        } been imported successfully`,
        type: 'success',
      });

      loading = false;
      dispatch('refreshtable');
      importCampaignFlowStore.closeImportModal();
    } catch (error) {
      alertStore.setError(error);
      loading = false;
    }
  };

  const handleRangeSelected = async (event: CustomEvent): Promise<void> => {
    const {startDate, endDate} = event.detail;
    // buttonLabel is bound to RangesDropdown and updated before this event fires
    importCampaignFlowStore.setDateRange(startDate, endDate, buttonLabel);
    await importCampaignFlowStore.fetchIssuers(dealId);
  };

  const handleClose = (): void => {
    // Only handle close when modal is actively open (user clicked X or outside)
    // Prevents double-close after successful import or interference with CreateGroupModal transition
    if ($importCampaignFlowStore.step === ImportCampaignFlowStep.IMPORT_MODAL) {
      cancelPendingSearch();
      importCampaignFlowStore.closeImportModal();
    }
  };

  onMount(async () => {
    await importCampaignFlowStore.fetchIssuers(dealId);
  });

  onDestroy(() => {
    importCampaignFlowStore.abortFetch();
    platformAbortController?.abort();
    cancelPendingSearch();
  });

  const handleCreativeLevelAddOption = (
    event: CustomEvent<{
      filter: string;
      value: string;
      condition: FilterCondition;
    }>
  ) => {
    importCampaignFlowStore.setCreativeLevel(
      event.detail.value as TestCategory
    );
  };

  const handleIssuerAddOption = (
    event: CustomEvent<{
      filter: string;
      value: string;
      condition: FilterCondition;
    }>
  ) => {
    importCampaignFlowStore.setIssuer(event.detail.value);
  };

  let searchValue: string = '';

  const debouncedSetSearchText = debounce((text: string) => {
    importCampaignFlowStore.setSearchText(text);
  }, SEARCH_DEBOUNCE_MS);

  /**
   * Cleanup function to cancel any pending debounced search operations.
   * Called when the modal is closed, destroyed, or when clearing search.
   */
  const cancelPendingSearch = (): void => {
    debouncedSetSearchText.cancel();
  };

  /**
   * Flushes any pending debounced search to ensure the store is in sync.
   * Called when transitioning to another state where we need the current search value preserved.
   */
  const flushPendingSearch = (): void => {
    debouncedSetSearchText.flush();
  };

  const handleSearchInput = (event: Event): void => {
    const value = (event.target as HTMLInputElement)?.value ?? '';
    searchValue = value;
    debouncedSetSearchText(value);
  };

  const handleSearchClear = (): void => {
    searchValue = '';
    cancelPendingSearch();
    importCampaignFlowStore.setSearchText('');
  };

  const updatePlatformOptions = async () => {
    platformAbortController?.abort();
    platformAbortController = new AbortController();
    const currentController = platformAbortController;

    try {
      const result = await updatePlatformFilterOptions(
        dealId,
        startDate,
        endDate,
        selectedIssuer,
        filterOptions,
        currentController
      );

      if (result !== null && !currentController.signal.aborted) {
        // Remove invalid platform conditions from filtersStore
        const validPlatformKeys = new Set(
          (result.platform as {key: string; label: string}[]).map(p => p.key)
        );
        const platformFilter = ($filtersStore['importCampaigns'] || []).find(
          f => f.filter.value === 'platform'
        );

        if (platformFilter?.conditions.length) {
          platformFilter.conditions
            .filter(c => !validPlatformKeys.has(c.value))
            .forEach(c => {
              filtersStore.removeCondition('importCampaigns', {
                filter: 'platform',
                value: c.value,
              });
            });
        }
        filterOptions.platform = result.platform;
      }
    } catch (error) {
      if (!(error instanceof Error && error.name === 'AbortError')) {
        console.error('Failed to update platform options:', error);
      }
    }
  };

  // Update platform options when issuer or date range changes
  $: if (startDate && endDate && selectedIssuer) {
    updatePlatformOptions();
  }

  // Reset filterOptions and filtersStore when mandatory filters are cleared
  $: if (!selectedIssuer || !selectedCreativeLevel) {
    filterOptions = {platform: []};
    filtersStore.clearFilters('importCampaigns');

    // Use tick() to ensure FilterRow is mounted before updating
    tick().then(() => {
      importCampaignsFilterRow?.updateAvailableOptions();
    });
  }
</script>

<Modal
  {open}
  size="2xl"
  title="Import Campaigns"
  on:close={handleClose}
  data-testid="import-campaigns-modal"
>
  <div slot="body" class="h-[600px] p-[1.5rem] flex flex-col gap-4">
    <RotatingPlaceholderSearchInput
      value={searchValue}
      inputTestId="import-campaigns-search-input"
      on:input={handleSearchInput}
      on:clear={handleSearchClear}
    />
    <div class="flex flex-row items-center gap-2">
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
        filter={{value: 'issuer', label: 'Issuer'}}
        bind:pending={issuerFilterPending}
        multiple={false}
        trailingIcon={false}
        searchable={true}
        filterAvailableValues={issuerFilterValues}
        checkedValues={selectedIssuer ? [selectedIssuer] : []}
        on:addOption={handleIssuerAddOption}
        fitContent
        ping={issuerFilterPending}
      />
      <FilterBadge
        filter={{value: 'Creative Level', label: 'Creative Level'}}
        bind:pending={creativeLevelFilterPending}
        multiple={false}
        trailingIcon={false}
        filterAvailableValues={creativeLevels}
        checkedValues={selectedCreativeLevel ? [selectedCreativeLevel] : []}
        on:addOption={handleCreativeLevelAddOption}
        fitContent
        ping={creativeLevelFilterPending}
      />
      <FilterRow
        bind:this={importCampaignsFilterRow}
        filterKey="importCampaigns"
        filters={importCampaignsFilters}
        bind:filterOptions
        bind:filtersStore
        fullWidth={false}
        disabled={!selectedIssuer || !selectedCreativeLevel}
      />
    </div>

    {#if $storeMandatoryFiltersSelected && datasource}
      {#key combinedFilterKey}
        <AgGridServerSideTable
          bind:this={importsTable}
          columnDefs={currentColumnDefs}
          {datasource}
          on:rowSelected={rowSelected}
          on:firstDataRendered={handleFirstDataRendered}
          multiRowSelection
        />
      {/key}
    {:else}
      <div
        class="flex flex-col items-center flex-1 justify-center px-6 py-10 bg-white border border-[#E7EAEF] rounded-xl w-full"
        data-testid="import-filters-required-message"
      >
        <Icon name="article" size="40dp" class="text-[#CED4DE]" />
        <div class="flex flex-col items-center justify-center">
          {#if isLoadingIssuers}
            <p class="text-sm text-[#6F7171]">
              Please wait while we load the data.
            </p>
          {:else}
            <h3 class="mb-1 text-xl font-medium text-[#4C4C4C]">
              Need more information to load data
            </h3>
            <p class="text-sm text-[#6F7171]">
              Please select date range, issuer and creative level for us to load
              data.
            </p>
          {/if}
        </div>
      </div>
    {/if}
  </div>
  <svelte:fragment slot="footer">
    <div class="flex gap-2 justify-start w-full">
      <Button
        label="Import as group"
        style="outlined"
        on:click={handleImportAsGroup}
        disabled={importButtonDisabled}
        data-testid="import-as-group-button"
      />
      <Button
        label="Import"
        on:click={handleImport}
        disabled={importButtonDisabled || loading}
        data-testid="import-button"
      />
    </div>
  </svelte:fragment>
</Modal>
