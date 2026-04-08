<script lang="ts">
  import {Badge} from 'Catalyst/components/Badge';
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {FilterCondition} from 'Catalyst/components/FilterBadge';
  import FilterBadge from 'Catalyst/components/FilterBadge/FilterBadge.svelte';
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import {Modal} from 'Catalyst/components/Modal';
  import SearchInput from 'Catalyst/components/SearchInput/SearchInput.svelte';
  import {getLocalTimeZone, today} from '@internationalized/date';
  import {createEventDispatcher} from 'svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import {activeReportStore} from 'Store/deals/cpt/reportsStore';
  import {
    executeReport,
    getCptReports,
    getIssuers,
    type CptReportResponse,
    type ExecuteReportResponse,
    type IssuerOption,
  } from 'Utility/campaignPerformanceTracker';

  export let open: boolean = false;
  export let dealId: string;

  const dispatch = createEventDispatcher<{
    reportLoaded: ExecuteReportResponse;
  }>();

  const endDate = today(getLocalTimeZone()).toString();
  const startDate = today(getLocalTimeZone()).subtract({years: 1}).toString();

  let issuersList: IssuerOption[] = [];
  let selectedIssuerId: string | null = null;
  let issuerCheckedValues: string[] = [];
  let issuerFilterPending = true;
  let isLoadingIssuers = false;

  let reports: CptReportResponse[] = [];
  let isLoadingReports = false;
  let isExecuting = false;
  let searchTerm = '';
  let selectedReportId: number | null = null;

  let prevOpen = false;

  $: if (open && !prevOpen) {
    prevOpen = true;
    selectedReportId ??= $activeReportStore?.id ?? null;
    if (issuersList.length === 0) {
      loadIssuers();
    } else if (selectedIssuerId) {
      // Re-fetch reports on every open so any saves are reflected immediately.
      loadReports(selectedIssuerId === 'all' ? null : selectedIssuerId);
    }
  } else if (!open) {
    prevOpen = false;
    searchTerm = '';
  }

  const loadIssuers = async () => {
    isLoadingIssuers = true;
    try {
      const fetched = await getIssuers(dealId, startDate, endDate);
      issuersList = [{key: 'all', label: 'All Issuers'}, ...fetched];
    } catch {
      issuersList = [{key: 'all', label: 'All Issuers'}];
    }
    isLoadingIssuers = false;
  };

  const loadReports = async (issuerId: string | null) => {
    isLoadingReports = true;
    try {
      reports = await getCptReports(dealId, issuerId);
    } catch {
      reports = [];
      alertStore.setError(new Error('Failed to load reports'));
    }
    isLoadingReports = false;
  };

  const handleIssuerAddOption = (
    event: CustomEvent<{
      filter: string;
      value: string;
      condition: FilterCondition;
    }>
  ) => {
    const value = event.detail.value;
    selectedIssuerId = value;
    issuerCheckedValues = [value];
    issuerFilterPending = false;
    loadReports(value === 'all' ? null : value);
  };

  $: filteredReports = searchTerm
    ? reports.filter(r =>
        r.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : reports;

  $: isSelectedReportVisible =
    selectedReportId !== null &&
    filteredReports.some(r => r.id === selectedReportId);

  const handleSelectReport = (id: number) => {
    selectedReportId = id;
  };

  const handleConfirmSelection = async () => {
    if (!selectedReportId) return;
    isExecuting = true;
    try {
      const result = await executeReport(dealId, selectedReportId);
      dispatch('reportLoaded', result);
      open = false;
    } catch (error) {
      alertStore.setError(error as Error);
    }
    isExecuting = false;
  };

  const handleClose = () => {
    open = false;
  };
</script>

<Modal
  bind:open
  title="Saved reports"
  size="sm"
  on:close={handleClose}
  data-testid="saved-reports-modal"
>
  <div slot="body" class="flex flex-col gap-4 p-4 min-h-[320px]">
    <FilterBadge
      filter={{value: 'issuer', label: 'Issuer'}}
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
    <SearchInput
      placeholder="Search reports"
      bind:value={searchTerm}
      inputTestId="saved-reports-search-input"
    />

    {#if !selectedIssuerId}
      <div
        class="flex flex-col items-center justify-center gap-2 py-10 text-center flex-1"
        data-testid="saved-reports-empty-state"
      >
        <div
          class="flex items-center justify-center w-12 h-12 rounded-full bg-[--palettes-brand-color-50] mb-2"
        >
          <Icon
            name="description"
            size="24dp"
            class="text-[--palettes-brand-color-300]"
          />
        </div>
        <p class="font-semibold text-gray-900">No previous reports to show</p>
        <p class="text-sm text-gray-500">
          Please select an issuer to see all reports.
        </p>
      </div>
    {:else if isLoadingReports}
      <div class="flex items-center justify-center py-10 flex-1 text-gray-500">
        Loading...
      </div>
    {:else if filteredReports.length === 0}
      <div class="flex items-center justify-center py-10 flex-1 text-gray-500">
        No reports found.
      </div>
    {:else}
      <ul class="flex flex-col" data-testid="saved-reports-list">
        {#each filteredReports as report (report.id)}
          <li>
            <button
              type="button"
              class="flex items-center gap-3 w-full px-3 py-3 rounded-lg text-left hover:bg-gray-50 transition-colors {selectedReportId ===
              report.id
                ? 'bg-gray-100'
                : ''}"
              data-testid="saved-reports-item-{report.id}"
              on:click={() => handleSelectReport(report.id)}
            >
              <div
                class="flex-shrink-0 w-9 h-9 flex items-center justify-center rounded-lg bg-[--palettes-brand-color-50]"
              >
                {#if selectedReportId === report.id}
                  <div
                    class="w-4 h-4 rounded-full border-2 border-[--palettes-brand-color-500] flex items-center justify-center"
                  >
                    <div
                      class="w-2 h-2 rounded-full bg-[--palettes-brand-color-500]"
                    ></div>
                  </div>
                {:else}
                  <span class="text-base leading-none"
                    >{report.icon ?? '⭐'}</span
                  >
                {/if}
              </div>
              <span class="text-sm font-medium text-gray-900 flex-1"
                >{report.name}</span
              >
              {#if !report.global}
                <Badge label="Private" size="xs" semantic="neutral" />
              {/if}
            </button>
          </li>
        {/each}
      </ul>
    {/if}
  </div>

  <svelte:fragment slot="footer">
    <Button
      label="Select report"
      disabled={!isSelectedReportVisible || isExecuting}
      on:click={handleConfirmSelection}
      data-testid="saved-reports-select-button"
    />
  </svelte:fragment>
</Modal>
