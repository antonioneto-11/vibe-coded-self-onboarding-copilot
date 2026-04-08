<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {ConfirmationModal} from 'Catalyst/components/ConfirmationModal';
  import {FilterCondition} from 'Catalyst/components/FilterBadge';
  import FilterBadge from 'Catalyst/components/FilterBadge/FilterBadge.svelte';
  import {IconButton} from 'Catalyst/components/IconButton';
  import {Menu} from 'Catalyst/components/Menu';
  import RangesDropdown from 'Components/Common/RangesDropdown/RangesDropdown.svelte';
  import FilterGroupPanel from 'Components/deals/campaignPerformanceTracker/reports/FilterGroupPanel.svelte';
  import FlexibleFilterBar from 'Components/deals/campaignPerformanceTracker/reports/FlexibleFilterBar.svelte';
  import SaveReportButton from 'Components/deals/campaignPerformanceTracker/reports/SaveReportButton.svelte';
  import SaveReportModal from 'Components/deals/campaignPerformanceTracker/reports/SaveReportModal.svelte';
  import SavedReportsModal from 'Components/deals/campaignPerformanceTracker/reports/SavedReportsModal.svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import {
    activeGroupIdStore,
    hasIncompleteFilterGroups,
    hasMandatoryFilters as hasReportingMandatoryFilters,
    mandatoryFilters,
    metadataStore,
    reportingStore,
  } from 'Store/deals/cpt/reportingStore';
  import type {Report, SavedReportConfig} from 'Store/deals/cpt/reportsStore';
  import {
    activeReportStore,
    dirtyReportStore,
    getPristineConfig,
    reportListStore,
    savedReportConfigStore,
  } from 'Store/deals/cpt/reportsStore';
  import type {ExecuteReportResponse} from 'Utility/campaignPerformanceTracker';
  import {
    datesRanges,
    defaultRange,
    deleteCptReport,
    getIssuers,
    getUpdatedSelectedIssuerId,
    mapPresetKeyToBackend,
    resolveDateRangeFromDates,
    saveCptReport,
    type IssuerOption,
  } from 'Utility/campaignPerformanceTracker';
  import {
    buildColumnDefs,
    buildFilterConfig,
    createPreloadedDatasource,
    createReportingDatasource,
    deserializeFilterGroups,
    hasIssuerId,
    serializeFilterGroups,
  } from 'Utility/cpt/reportingDatasource';
  import {getCurrentUserId} from 'Utility/document';
  import type {ColDef, IServerSideDatasource} from 'ag-grid-community';
  import {onDestroy, onMount} from 'svelte';
  import ReportIdentityHeader from './ReportIdentityHeader.svelte';
  import ReportsEmptyState from './ReportsEmptyState.svelte';
  import ReportsTable from './ReportsTable.svelte';

  let reportRunning = false;
  let currentDatasource: IServerSideDatasource | undefined = undefined;
  let currentColumnDefs: ColDef[] = [];
  let currentDimension: string = '';
  let savedReportsModalOpen = false;
  let saveReportModalOpen = false;
  let actionsMenuOpen = false;
  let showDeleteConfirmation = false;
  let showNewReportConfirmation = false;
  let isDeletingReport = false;
  let isSavingReport = false;
  let reportLoadKey = 0;

  const handleSavedReportsClick = () => {
    savedReportsModalOpen = true;
  };

  export let dealId: string;
  export let issuersList: IssuerOption[] = [];

  /**
   * Derive the display label and datesRanges key from reportingStore.dateRange.
   * reportingStore defaults to {preset:'last_30_days'} and persists across
   * remounts, so this always returns the correct state on (re)mount.
   */
  const getInitialDateRange = (): {label: string; key: string} => {
    const date = $reportingStore.filterConfig.mandatory.date;

    if (!date) {
      return {label: 'Last 30 days', key: 'last30Days'};
    }

    if (date.preset) {
      for (const [key, range] of datesRanges.entries()) {
        if (key !== 'custom' && mapPresetKeyToBackend(key) === date.preset) {
          return {label: range.label, key};
        }
      }
      return {label: 'Last 30 days', key: 'last30Days'};
    }

    return resolveDateRangeFromDates(date.start_date, date.end_date);
  };

  const initialRange = getInitialDateRange();
  let buttonLabel: string = initialRange.label;
  let selectedDateRangeKey: string = initialRange.key;
  let menuOpen: boolean = false;
  let issuerAbortController: AbortController | null = null;
  let isValidatingIssuers = false;
  let reportName = 'Untitled report';
  let reportDescription = '';
  let reportIcon = '📊';

  // Handle date range selection
  const handleRangeSelected = async (event: CustomEvent): Promise<void> => {
    const {startDate, endDate} = event.detail;
    const {label, key} = resolveDateRangeFromDates(startDate, endDate);

    if (key !== 'custom') {
      reportingStore.setDateRange({preset: mapPresetKeyToBackend(key)});
    } else {
      reportingStore.setDateRange({start_date: startDate, end_date: endDate});
    }
    buttonLabel = label;
    selectedDateRangeKey = key;

    // Update issuers list
    isValidatingIssuers = true;

    issuerAbortController?.abort();
    issuerAbortController = new AbortController();

    try {
      const updatedIssuersList = await getIssuers(
        dealId,
        startDate,
        endDate,
        issuerAbortController.signal
      );

      // Validate and update selected issuer in both stores
      const currentIssuerId = $mandatoryFilters.issuerId;
      const updatedIssuerId = getUpdatedSelectedIssuerId(
        currentIssuerId ? String(currentIssuerId) : null,
        updatedIssuersList
      );
      const resolvedIssuerId = updatedIssuerId ? Number(updatedIssuerId) : null;
      reportingStore.setIssuerId(resolvedIssuerId);
      issuersList = updatedIssuersList;
      isValidatingIssuers = false;
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }
      console.error(error);
      issuersList = [];
      reportingStore.setIssuerId(null);
      isValidatingIssuers = false;
    }
  };

  // Handle issuer selection
  const handleIssuerAddOption = (
    event: CustomEvent<{
      filter: string;
      value: string;
      condition: FilterCondition;
    }>
  ) => {
    const issuerId = Number.parseInt(event.detail.value, 10);
    const validIssuerId = Number.isNaN(issuerId) ? null : issuerId;
    reportingStore.setIssuerId(validIssuerId);
  };

  const handleGroupByAddOption = (
    event: CustomEvent<{
      filter: string;
      value: string;
      condition: FilterCondition;
    }>
  ) => {
    reportingStore.setDimension(event.detail.value);
  };

  // Customize columns selector actions
  const handleColumnsAddOption = (
    event: CustomEvent<{
      filter: string;
      value: string;
      condition: FilterCondition;
    }>
  ) => {
    const current = $reportingStore.columnConfig?.columns ?? [];
    if (!current.includes(event.detail.value)) {
      reportingStore.setColumns([...current, event.detail.value]);
    }
  };

  const handleColumnsRemoveOption = (
    event: CustomEvent<{filter: string; value: string}>
  ) => {
    const current = $reportingStore.columnConfig?.columns ?? [];
    reportingStore.setColumns(
      current.filter(col => col !== event.detail.value)
    );
  };

  const handleColumnsBulkSelect = (
    event: CustomEvent<{filter: string; values: string[]}>
  ) => {
    reportingStore.setColumns(event.detail.values);
  };

  const handleRunReportClick = () => {
    const state = $reportingStore;
    const aggregationConfig = state.aggregationConfig;
    const metadata = $metadataStore;
    const {dimension} = aggregationConfig;

    if (
      !hasIssuerId(state) ||
      !dimension ||
      !metadata ||
      aggregationConfig.columns.length === 0
    )
      return;

    const filterConfig = buildFilterConfig(state);

    currentDimension = dimension;
    currentColumnDefs = buildColumnDefs(
      dimension,
      aggregationConfig.columns,
      metadata,
      state.sortConfig
    );
    currentDatasource = createReportingDatasource(
      dealId,
      filterConfig,
      aggregationConfig
    );
    reportRunning = true;
  };

  const buildCurrentConfig = (): SavedReportConfig => ({
    name: reportName,
    description: reportDescription,
    icon: reportIcon,
    filterConfig: $reportingStore.filterConfig,
    aggregationConfig: $reportingStore.aggregationConfig,
    sortConfig: $reportingStore.sortConfig,
    columnConfig: $reportingStore.columnConfig,
  });

  const handleSaveReport = async (): Promise<void> => {
    const activeReport = $activeReportStore;
    if (!activeReport || isSavingReport) return;

    isSavingReport = true;

    try {
      const currentConfig = buildCurrentConfig();
      const payload = {
        name: currentConfig.name,
        description: currentConfig.description,
        icon: currentConfig.icon,
        filter_config: {
          mandatory: {
            issuer_id: currentConfig.filterConfig.mandatory.issuerId,
            date: currentConfig.filterConfig.mandatory.date,
          },
          filter_groups: serializeFilterGroups(
            currentConfig.filterConfig.filterGroups
          ),
          group_connector: currentConfig.filterConfig.groupConnector,
        },
        aggregation_config: {
          dimension: currentConfig.aggregationConfig.dimension,
          columns: currentConfig.aggregationConfig.columns,
        },
        sort_config: currentConfig.sortConfig,
        column_config: currentConfig.columnConfig,
      };

      await saveCptReport(dealId, activeReport.id, payload);

      savedReportConfigStore.set(currentConfig);
      activeReportStore.update(r =>
        r
          ? {
              ...r,
              name: reportName,
              description: reportDescription,
              icon: reportIcon,
            }
          : r
      );
      reportListStore.update(list =>
        list.map(r =>
          r.id === activeReport.id
            ? {
                ...r,
                name: reportName,
                description: reportDescription,
                icon: reportIcon,
              }
            : r
        )
      );
      alertStore.setAlert({type: 'success', message: 'Report saved'});
    } catch (error) {
      alertStore.setError(error as Error);
    } finally {
      isSavingReport = false;
    }
  };

  const handleSaveAsNew = (): void => {
    saveReportModalOpen = true;
  };

  const handleReportSaved = (
    event: CustomEvent<{name: string; description: string}>
  ): void => {
    reportName = event.detail.name;
    reportDescription = event.detail.description;
  };

  const resetToPristine = (): void => {
    const pristine = getPristineConfig();

    activeReportStore.set(null);
    savedReportConfigStore.set(pristine);

    reportName = pristine.name;
    reportDescription = pristine.description;
    reportIcon = pristine.icon;
  };

  const handleCreateNewReport = async (): Promise<void> => {
    resetToPristine();
    reportingStore.reset();

    reportRunning = false;
    currentDatasource = undefined;
    currentColumnDefs = [];
    currentDimension = '';

    const dateRange = getInitialDateRange();
    buttonLabel = dateRange.label;
    selectedDateRangeKey = dateRange.key;

    // Apply default columns from metadata and sync both stores so dirty stays false
    const defaults =
      $metadataStore?.available_columns
        .filter(col => col.default)
        .map(col => col.field) || [];
    reportingStore.setColumns(defaults);

    const columnConfig = defaults.length > 0 ? {columns: defaults} : null;
    savedReportConfigStore.update(baseline => ({
      ...baseline,
      aggregationConfig: {...baseline.aggregationConfig, columns: defaults},
      columnConfig,
    }));

    // Refresh issuers for the default date range
    try {
      const range = datesRanges.get(selectedDateRangeKey);
      const startDate = range?.startDate || defaultRange.startDate;
      const endDate = range?.endDate || defaultRange.endDate;
      issuersList = await getIssuers(dealId, startDate, endDate);
    } catch (error) {
      console.error(error);
      issuersList = [];
    }
  };

  const handleNewReportClick = (): void => {
    if ($dirtyReportStore) {
      showNewReportConfirmation = true;
    } else {
      handleCreateNewReport();
    }
  };

  const handleConfirmNewReport = (): void => {
    showNewReportConfirmation = false;
    handleCreateNewReport();
  };

  const handleCloseNewReportConfirmation = (): void => {
    showNewReportConfirmation = false;
  };

  const reportIsDeletableByCurrentUser = (report: Report | null): boolean => {
    if (report?.userId === null || report?.userId === undefined) return false;
    const currentId = getCurrentUserId();
    if (
      currentId === null ||
      currentId === undefined ||
      Number.isNaN(Number(currentId))
    )
      return false;
    return report.userId === currentId;
  };

  const handleDeleteReportClick = (): void => {
    if (!reportIsDeletableByCurrentUser($activeReportStore)) return;

    actionsMenuOpen = false;
    showDeleteConfirmation = true;
  };

  const handleCloseDeleteConfirmation = (): void => {
    showDeleteConfirmation = false;
  };

  const handleConfirmDelete = async (): Promise<void> => {
    const reportToDelete = $activeReportStore;
    if (!reportToDelete || isDeletingReport) return;
    if (!reportIsDeletableByCurrentUser(reportToDelete)) return;

    isDeletingReport = true;

    try {
      await deleteCptReport(dealId, reportToDelete.id);

      reportListStore.update(reportList =>
        reportList.filter(report => report.id !== reportToDelete.id)
      );
      resetToPristine();

      alertStore.setAlert({
        type: 'success',
        message: 'Report deleted successfully',
      });
    } catch (error) {
      alertStore.setError(error as Error);
    } finally {
      isDeletingReport = false;
      showDeleteConfirmation = false;
    }
  };

  const handleReportLoaded = (event: CustomEvent<ExecuteReportResponse>) => {
    const {report, rows, row_count} = event.detail;
    const issuerId = report.filter_config.mandatory?.issuer_id ?? null;

    activeReportStore.set({
      id: report.id,
      name: report.name,
      icon: report.icon,
      userId: report.user_id,
      issuerId: issuerId ?? undefined,
      description: report.description,
    });

    reportName = report.name;
    reportDescription = report.description ?? '';
    reportIcon = report.icon ?? '📊';

    const dimension = report.aggregation_config?.dimension ?? null;
    const metricColumns = report.aggregation_config?.columns ?? [];

    const config: SavedReportConfig = {
      name: report.name,
      description: report.description ?? '',
      icon: report.icon ?? '📊',
      filterConfig: {
        mandatory: {
          issuerId,
          date: report.filter_config.mandatory?.date ?? null,
        },
        filterGroups: deserializeFilterGroups(
          report.filter_config?.filter_groups ?? []
        ),
        groupConnector: report.filter_config?.group_connector ?? 'AND',
      },
      aggregationConfig: {
        dimension,
        columns: metricColumns,
      },
      sortConfig: report.sort_config ?? null,
      columnConfig: metricColumns.length > 0 ? {columns: metricColumns} : null,
    };

    savedReportConfigStore.set(config);
    reportingStore.set(config);

    const dateRange = getInitialDateRange();
    buttonLabel = dateRange.label;
    selectedDateRangeKey = dateRange.key;

    const metadata = $metadataStore;

    if (dimension && metadata && metricColumns.length > 0) {
      currentDimension = dimension;
      currentColumnDefs = buildColumnDefs(
        dimension,
        metricColumns,
        metadata,
        config.sortConfig
      );
      currentDatasource = createPreloadedDatasource(rows, row_count, dimension);

      reportRunning = true;
      reportLoadKey += 1;
    }
  };

  const handleSortChanged = (
    sort: {colId: string; sort: string} | null
  ): void => {
    if (sort) {
      reportingStore.setSortConfig({
        sort_field: sort.colId,
        sort_order: sort.sort.toUpperCase(),
      });
    } else {
      reportingStore.setSortConfig(null);
    }

    if ($hasReportingMandatoryFilters) {
      handleRunReportClick();
    }
  };

  const handleBeforeUnload = (event: BeforeUnloadEvent): void => {
    if ($dirtyReportStore) {
      event.preventDefault();
    }
  };

  onMount(async () => {
    window.addEventListener('beforeunload', handleBeforeUnload);
    // Fetch reporting metadata once (cached in store until page reload)
    await reportingStore.fetchMetadata(dealId);

    if (issuersList.length === 0) {
      try {
        // Derive dates from reportingStore's own date range (independent of cptFiltersStore)
        const date = $reportingStore.filterConfig.mandatory.date;
        let startDate: string, endDate: string;

        if (date?.start_date && date?.end_date) {
          startDate = date.start_date;
          endDate = date.end_date;
        } else {
          const range = datesRanges.get(selectedDateRangeKey);
          startDate = range?.startDate || defaultRange.startDate;
          endDate = range?.endDate || defaultRange.endDate;
        }

        issuersList = await getIssuers(dealId, startDate, endDate);
      } catch (error) {
        console.error(error);
        issuersList = [];
      }
    }

    // Initial column mount if the user hasn't already made a selection.
    // This preserves the user's column choices when switching between tabs.
    // After setting defaults, sync savedReportConfigStore so the baseline
    // matches the initialized state and dirty detection starts clean.
    const currentColumns = $reportingStore.columnConfig?.columns ?? [];
    if (currentColumns.length === 0) {
      const defaults =
        $metadataStore?.available_columns
          .filter(col => col.default)
          .map(col => col.field) || [];
      reportingStore.setColumns(defaults);
      const columnConfig = defaults.length > 0 ? {columns: defaults} : null;
      savedReportConfigStore.update(baseline => ({
        ...baseline,
        aggregationConfig: {...baseline.aggregationConfig, columns: defaults},
        columnConfig,
      }));
    }
  });

  onDestroy(() => {
    issuerAbortController?.abort();
    window.removeEventListener('beforeunload', handleBeforeUnload);
  });

  $: issuerFilterPending = !$mandatoryFilters.issuerId;
  $: groupByFilterPending = !$mandatoryFilters.dimension;
  $: dateButtonLabel = `Date Range: ${buttonLabel}`;
  $: issuerCheckedValues = $mandatoryFilters.issuerId
    ? [String($mandatoryFilters.issuerId)]
    : [];

  // Transform groupable_dimensions from metadata into FilterBadge format
  $: groupByOptions =
    $metadataStore?.groupable_dimensions.map(dim => ({
      key: dim.field,
      label: dim.label,
    })) || [];

  $: groupByCheckedValues = $mandatoryFilters.dimension
    ? [$mandatoryFilters.dimension]
    : [];

  // Customize Columns options from metadata
  $: columnOptions =
    $metadataStore?.available_columns.map(col => ({
      key: col.field,
      label: col.label,
    })) || [];
  $: defaultColumnValues =
    $metadataStore?.available_columns
      .filter(col => col.default)
      .map(col => col.field) || [];
  $: columnsCheckedValues = $reportingStore.columnConfig?.columns ?? [];
  $: activeReportName = $activeReportStore?.name ?? '';
  $: deleteReportMessage = activeReportName
    ? `'${activeReportName}' will be permanently deleted. Your current query results will remain visible until you navigate away or load a different report.`
    : '';
  $: canDeleteActiveReport = reportIsDeletableByCurrentUser($activeReportStore);

  $: {
    // Store references must appear directly in the reactive block for Svelte
    // to track them. Calling buildCurrentConfig() alone hides them from the
    // dependency tracker, so we destructure $reportingStore here explicitly.
    const {filterConfig, aggregationConfig, sortConfig, columnConfig} =
      $reportingStore;
    const currentState: SavedReportConfig = {
      name: reportName,
      description: reportDescription,
      icon: reportIcon,
      filterConfig,
      aggregationConfig,
      sortConfig,
      columnConfig,
    };
    dirtyReportStore.set(
      JSON.stringify(currentState) !== JSON.stringify($savedReportConfigStore)
    );
  }

  $: canSaveExisting =
    $activeReportStore !== null &&
    reportIsDeletableByCurrentUser($activeReportStore) &&
    $hasReportingMandatoryFilters &&
    !$hasIncompleteFilterGroups;

  $: canSaveAsNew =
    $hasReportingMandatoryFilters && !$hasIncompleteFilterGroups;
</script>

<div class="flex justify-end gap-2">
  <Button
    label="Saved reports"
    style="outlined"
    on:click={handleSavedReportsClick}
    data-testid="saved-reports-button"
  />
  <Button
    label="Create new report"
    style="filled"
    on:click={handleNewReportClick}
    disabled={!$dirtyReportStore && !$activeReportStore}
    data-testid="create-new-report-button"
  />
</div>

<ReportIdentityHeader
  bind:name={reportName}
  bind:description={reportDescription}
  bind:icon={reportIcon}
  dirty={$dirtyReportStore}
/>

<div class="flex flex-row justify-between items-center gap-2">
  <div class="flex flex-row gap-2 items-center overflow-x-auto min-w-0 py-1">
    <RangesDropdown
      {datesRanges}
      defaultRange={datesRanges.get('last30Days') || defaultRange}
      bind:menuOpen
      bind:buttonLabel
      placement="bottom-start"
      on:rangeSelected={handleRangeSelected}
    >
      <div slot="trigger" class="md:whitespace-nowrap">
        <button data-testid="reports-date-range-filter-button">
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
      checkedValues={issuerCheckedValues}
      on:addOption={handleIssuerAddOption}
      fitContent
      searchable
      ping={issuerFilterPending}
    />
    <FilterBadge
      filter={{
        value: 'groupBy',
        label: 'Group By',
      }}
      bind:pending={groupByFilterPending}
      multiple={false}
      trailingIcon={false}
      bind:filterAvailableValues={groupByOptions}
      checkedValues={groupByCheckedValues}
      on:addOption={handleGroupByAddOption}
      fitContent
      searchable={false}
      ping={groupByFilterPending}
    />
    <FilterBadge
      filter={{
        value: 'customizeColumns',
        label: 'Customize columns',
      }}
      multiple={true}
      trailingIcon={false}
      bind:filterAvailableValues={columnOptions}
      checkedValues={columnsCheckedValues}
      on:addOption={handleColumnsAddOption}
      on:removeOption={handleColumnsRemoveOption}
      on:bulkSelect={handleColumnsBulkSelect}
      searchable
      showBulkActions
      defaultCheckedValues={defaultColumnValues}
    />

    <FlexibleFilterBar />
  </div>
  <div class="flex flex-row gap-2 items-center shrink-0">
    <Button
      label="Run Report"
      style="outlined"
      class="rounded-full !outline-none border-transparent bg-white px-6 text-[--palettes-brand-color-500] shadow-none hover:!bg-[--palettes-brand-color-50] hover:!text-[--palettes-brand-color-500] disabled:!border-transparent disabled:!outline-none disabled:!bg-transparent disabled:!text-[#98A2B3] disabled:!shadow-none disabled:shadow-none disabled:hover:!bg-transparent disabled:hover:!text-[#98A2B3]"
      on:click={handleRunReportClick}
      disabled={!$hasReportingMandatoryFilters ||
        (reportRunning && !$dirtyReportStore) ||
        $hasIncompleteFilterGroups}
      data-testid="reports-run-report-button"
    />
    <SaveReportButton
      dirty={$dirtyReportStore}
      {canSaveExisting}
      {canSaveAsNew}
      onSaveReport={handleSaveReport}
      onSaveAsNew={handleSaveAsNew}
    />
    <div
      style="--icon-button-base-focus-ring-color: transparent; --icon-button-base-focus-ring-width: 0px; --icon-button-variants-style-outlined-surface-focus: #F9FAFB; --icon-button-variants-style-outlined-surface-active: #F9FAFB; --icon-button-variants-style-outlined-on-surface-default: #D0D5DD;"
    >
      <IconButton
        icon="more_horiz"
        aria-label="More report actions"
        style="outlined"
        class="rounded-full border-[#D0D5DD] bg-white text-[#667085] shadow-sm transition-colors hover:bg-[#F9FAFB] hover:text-[#354764]"
        data-testid="reports-actions-button"
      />
    </div>
    <Menu bind:open={actionsMenuOpen} placement="bottom-end" style="default">
      <button
        type="button"
        class="w-56 px-4 py-2 text-left text-sm font-medium hover:bg-[#FEF3F2] disabled:cursor-not-allowed disabled:text-gray-400 disabled:hover:bg-transparent {canDeleteActiveReport
          ? 'text-red-600'
          : 'text-gray-400'}"
        disabled={!canDeleteActiveReport}
        data-testid="delete-report-menu-item"
        on:click={handleDeleteReportClick}
      >
        Delete report
      </button>
    </Menu>
  </div>
</div>

{#if $activeGroupIdStore}
  {@const activeGroup = $reportingStore.filterConfig.filterGroups.find(
    g => g.id === $activeGroupIdStore
  )}
  {#if activeGroup}
    {@const phaseColumns = ($metadataStore?.filterable_columns ?? []).filter(
      c => c.phase === activeGroup.phase
    )}
    {#key $activeGroupIdStore}
      <FilterGroupPanel group={activeGroup} {phaseColumns} />
    {/key}
  {/if}
{/if}

{#if reportRunning}
  {#key reportLoadKey}
    <ReportsTable
      datasource={currentDatasource}
      columnDefs={currentColumnDefs}
      dimensionField={currentDimension}
      onSortChanged={handleSortChanged}
    />
  {/key}
{:else}
  <ReportsEmptyState
    issuerSelected={!issuerFilterPending}
    groupBySelected={!groupByFilterPending}
  />
{/if}

<SavedReportsModal
  bind:open={savedReportsModalOpen}
  {dealId}
  on:reportLoaded={handleReportLoaded}
/>

<SaveReportModal
  bind:open={saveReportModalOpen}
  {dealId}
  {reportName}
  {reportDescription}
  {reportIcon}
  on:reportSaved={handleReportSaved}
/>

<ConfirmationModal
  bind:open={showDeleteConfirmation}
  title="Delete report"
  message={deleteReportMessage}
  confirmButtonLabel={isDeletingReport ? 'Deleting...' : 'Delete'}
  cancelButtonLabel="Cancel"
  onConfirm={handleConfirmDelete}
  onClose={handleCloseDeleteConfirmation}
  data-testid="cpt-delete-report-confirmation-modal"
/>

<ConfirmationModal
  bind:open={showNewReportConfirmation}
  title="Start a new report?"
  message="Your unsaved changes will be lost."
  confirmButtonLabel="Continue"
  cancelButtonLabel="Cancel"
  onConfirm={handleConfirmNewReport}
  onClose={handleCloseNewReportConfirmation}
  data-testid="cpt-new-report-confirmation-modal"
/>
