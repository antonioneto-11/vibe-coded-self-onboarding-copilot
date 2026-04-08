<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import Card from 'Catalyst/components/Card/Card.svelte';
  import type {Option} from 'Catalyst/components/SelectInput';
  import SelectInput from 'Catalyst/components/SelectInput/SelectInput.svelte';
  import AgGridServerSideTable from 'Components/AgGridTable/AgGridServerSideTable.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import AnalyticsFrame from 'Components/deals/analytics/components/AnalyticsFrame.svelte';
  import type {
    DashboardCallback,
    DealMakerEventCallback,
    ReinitializeSdkCallback,
  } from 'Components/deals/analytics/components/CompassWrapper.svelte';
  import Dashboard from 'Components/deals/analytics/components/Dashboard.svelte';
  import QueryClientProvider from 'Components/QueryClient/Provider.svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import {performanceDataColumnDefs} from 'Utility/deals/analytics/dealForecasting';
  import {exportPerformanceData} from 'Utility/deals/analytics/exportPerformanceData';
  import {createPerformanceDataDatasource} from 'Utility/deals/analytics/performanceData';
  import type {PerformanceDataFilters} from 'Utility/deals/analytics/types';
  import type {
    AnalyticsResponseV2,
    Dashboard as DashboardType,
  } from 'Utility/deals/getAnalytics';
  import {downloadFile} from 'Utility/file/downloadFile';
  import {getDealIdFromUrl} from 'Utility/url';
  import ForecastingCalculator from './ForecastingCalculator.svelte';

  type Metadata = {
    component: string;
    sandbox_enabled: boolean;
    sandbox_dashboard: string;
  };

  type TimeRangeOption = Omit<Option, 'value'> & {
    value: PerformanceDataFilters['aggregation'];
  };

  // Props for the frame
  export let hideNavigation: boolean = false;
  export let lookerSDKReady: boolean = false;
  export let analyticsObject: AnalyticsResponseV2 | null = null;
  export let currentTabData: DashboardType = null;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let embedSDK: any = null;
  export let onDealMakerEvent: DealMakerEventCallback | null = null;
  export let onDrawerDashboardReady: DashboardCallback | null = null;
  export let hideDrawer: boolean = true;
  export let drawerEmbedUrl: string = '';
  export let closeDrawer: (() => void) | null = null;
  export let currentTab: string = '';

  // Props for this layout's content
  export let layoutMetadata: Metadata;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  export let dashboardInstance: any;
  export let onDashboardReady: DashboardCallback | null = null;
  export let reinitializeSdk: ReinitializeSdkCallback | null = null;

  let tableRef: AgGridServerSideTable;

  const dealId = getDealIdFromUrl();

  void dashboardInstance;

  let pollingComplete: boolean = true;
  let currentDashboardUrl: string = currentTabData.embedUrl;
  let sdkVersion: number = 0;
  let isSwitching: boolean = false;

  const handleDashboardSwitch = async (slug: string): Promise<void> => {
    if (!slug) {
      console.warn('No slug provided for dashboard switch.');
      return;
    }

    const newUrl = `/embed/dashboards/${slug}`;

    isSwitching = true;

    // Reinitialize SDK to get fresh SSO credentials
    // Critical for multi-tab scenarios where SDK singleton may be stale
    if (reinitializeSdk) {
      await reinitializeSdk();
    }

    // Update URL and increment version to force complete remount with fresh SDK
    currentDashboardUrl = newUrl;
    sdkVersion += 1;
    isSwitching = false;
  };

  const extractMainDashboardSlug = (
    currentTab: DashboardType
  ): string | null => {
    if (!currentTab?.embedUrl) return null;
    const match = currentTab.embedUrl.match(/\/embed\/dashboards\/(.+)$/);
    return match ? match[1] : null;
  };

  $: sandboxDashboard = layoutMetadata?.sandbox_dashboard;
  $: mainDashboardSlug = extractMainDashboardSlug(currentTabData);

  const timeRangeOptions: TimeRangeOption[] = [
    {label: 'Last 7 Days', value: 'last_7_days'},
    {label: 'Daily', value: 'daily'},
    {label: 'Weekly', value: 'weekly'},
    {label: 'Monthly', value: 'monthly'},
  ];

  let selectedTimeRange: TimeRangeOption = timeRangeOptions[0];

  $: performanceDataDatasource = createPerformanceDataDatasource({
    dealId,
    aggregation: selectedTimeRange.value,
  });

  $: columnDefs = performanceDataColumnDefs(selectedTimeRange.value);

  $: if (tableRef && pollingComplete) {
    refreshTable();
  }

  const refreshTable = () => {
    tableRef.refreshServerSide();
  };

  const handleTimeRangeChange = (event: CustomEvent<TimeRangeOption>): void => {
    selectedTimeRange = event.detail;
  };

  let isExporting = false;

  const handleExport = async (): Promise<void> => {
    isExporting = true;
    try {
      const file = await exportPerformanceData(dealId, selectedTimeRange.value);
      downloadFile(file);
      alertStore.setAlert({
        type: 'success',
        message: 'Performance data exported successfully',
      });
    } catch (error) {
      alertStore.setError(error as Error);
    } finally {
      isExporting = false;
    }
  };
</script>

<AnalyticsFrame
  {hideNavigation}
  {lookerSDKReady}
  {analyticsObject}
  {currentTabData}
  {embedSDK}
  {onDealMakerEvent}
  {onDrawerDashboardReady}
  {hideDrawer}
  {drawerEmbedUrl}
  {closeDrawer}
  bind:currentTab
>
  <!-- Custom layout: Forecasting component appears above the main dashboard -->
  {#if layoutMetadata?.sandbox_enabled}
    <QueryClientProvider>
      <ForecastingCalculator
        bind:pollingComplete
        on:preview={() => handleDashboardSwitch(sandboxDashboard)}
        on:commit={() => handleDashboardSwitch(mainDashboardSlug)}
      />
    </QueryClientProvider>
  {/if}

  <Card
    class="dashboard-items flex-1 min-w-0"
    data-testid="compass-forecasting-layout"
  >
    {#if lookerSDKReady && currentTabData && pollingComplete && !isSwitching}
      {#key `${currentDashboardUrl}-${sdkVersion}`}
        <Dashboard
          embedUrl={currentDashboardUrl}
          {onDashboardReady}
          {onDealMakerEvent}
          {embedSDK}
        />
      {/key}
    {:else}
      <div class="mt-4 flex flex-col items-center justify-center">
        <Spinner size="sm" />
        <p class="mt-8 text-[#4c5f7c]">Generating visualization</p>
      </div>
    {/if}
  </Card>

  <Card
    data-testid="performance-data-card"
    class="flex flex-col h-[50rem] mb-4"
  >
    <div
      class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-16 mb-4"
    >
      <p class="font-500 text-gray-700">Performance Data</p>
      <div class="flex items-center gap-2">
        <SelectInput
          class="w-[10rem]"
          options={timeRangeOptions}
          value={selectedTimeRange}
          on:select={handleTimeRangeChange}
          data-testid="performance-data-time-range"
        />
        {#if layoutMetadata?.sandbox_enabled}
          <Button
            label="Export"
            leadingIcon={isExporting ? 'downloading' : 'download'}
            style="tonal"
            semantic="success"
            size="sm"
            disabled={!pollingComplete || isExporting}
            on:click={handleExport}
            data-testid="performance-data-export-button"
          />
        {/if}
      </div>
    </div>
    {#if !pollingComplete}
      <div class="flex justify-center items-center">
        <Spinner size="sm" />
      </div>
    {:else}
      <AgGridServerSideTable
        bind:this={tableRef}
        {columnDefs}
        datasource={performanceDataDatasource}
        disableRowSelection={true}
        data-testid="performance-data-grid"
      />
    {/if}
  </Card>
</AnalyticsFrame>
