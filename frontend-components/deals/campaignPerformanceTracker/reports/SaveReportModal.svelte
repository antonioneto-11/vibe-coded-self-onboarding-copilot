<script lang="ts">
  import Button from 'Catalyst/components/Button/Button.svelte';
  import {Modal} from 'Catalyst/components/Modal';
  import {Switch} from 'Catalyst/components/Switch';
  import {TextArea} from 'Catalyst/components/TextArea';
  import {TextInput} from 'Catalyst/components/TextInput';
  import {createEventDispatcher} from 'svelte';
  import {alertStore} from 'Store/LocalAlertStore';
  import {reportingStore} from 'Store/deals/cpt/reportingStore';
  import {
    activeReportStore,
    reportListStore,
    savedReportConfigStore,
  } from 'Store/deals/cpt/reportsStore';
  import {createReport, type CreateReportPayload} from 'Utility/cpt/reportApi';
  import {serializeFilterGroups} from 'Utility/cpt/reportingDatasource';

  export let open: boolean = false;
  export let dealId: string;
  export let reportName: string = 'Untitled report';
  export let reportDescription: string = '';
  export let reportIcon: string = '📊';

  const dispatch = createEventDispatcher<{
    reportSaved: {name: string; description: string};
  }>();

  let modalName: string = reportName;
  let modalDescription: string = reportDescription;
  let makePrivate: boolean = false;
  let isSaving: boolean = false;

  $: if (open) {
    modalName = reportName;
    modalDescription = reportDescription;
    makePrivate = false;
    isSaving = false;
  }

  const handleSave = async (): Promise<void> => {
    if (!modalName.trim() || isSaving) return;

    isSaving = true;

    const state = $reportingStore;
    const {mandatory} = state.filterConfig;

    const payload: CreateReportPayload = {
      name: modalName,
      description: modalDescription,
      icon: reportIcon,
      global: !makePrivate,
      filter_config: {
        mandatory: {
          issuer_id: mandatory.issuerId,
          date: mandatory.date,
        },
        filter_groups: serializeFilterGroups(state.filterConfig.filterGroups),
        group_connector: state.filterConfig.groupConnector,
      },
      aggregation_config: {
        dimension: state.aggregationConfig.dimension,
        columns: state.aggregationConfig.columns,
      },
      column_config: state.columnConfig,
      sort_config: state.sortConfig,
    };

    try {
      const newReport = await createReport(dealId, payload);
      const reportEntry = {
        id: newReport.id,
        name: newReport.name,
        icon: newReport.icon,
        userId: newReport.user_id,
      };
      activeReportStore.set(reportEntry);
      reportListStore.update(list => [...list, reportEntry]);
      savedReportConfigStore.set({
        name: modalName,
        description: modalDescription,
        icon: reportIcon,
        filterConfig: state.filterConfig,
        aggregationConfig: state.aggregationConfig,
        sortConfig: state.sortConfig,
        columnConfig: state.columnConfig,
      });
      dispatch('reportSaved', {name: modalName, description: modalDescription});
      alertStore.setAlert({type: 'success', message: 'Report saved'});
      open = false;
    } catch (error) {
      alertStore.setError(error as Error);
    } finally {
      isSaving = false;
    }
  };
</script>

<Modal
  bind:open
  title="Save as new report"
  size="sm"
  data-testid="save-report-modal"
>
  <div slot="body" class="flex flex-col gap-4 p-4">
    <TextInput
      label="Report name"
      placeholder="Untitled report"
      bind:value={modalName}
      inputTestId="save-report-modal-name-input"
    />
    <TextArea
      label="Report description"
      placeholder="Add description"
      bind:value={modalDescription}
      inputTestId="save-report-modal-description-input"
    />
    <div class="flex flex-col gap-1">
      <div class="flex items-center justify-between">
        <span class="text-sm font-medium text-gray-700"
          >Make this report private</span
        >
        <Switch
          bind:checked={makePrivate}
          name="make-private"
          data-testid="save-report-modal-private-toggle"
        />
      </div>
      <p class="text-sm text-gray-500">
        {#if makePrivate}
          This report will be visible to only you.
        {:else}
          This report will be visible to all users.
        {/if}
      </p>
    </div>
  </div>

  <svelte:fragment slot="footer">
    <Button
      label={isSaving ? 'Saving...' : 'Save as new report'}
      disabled={!modalName.trim() || isSaving}
      on:click={handleSave}
      data-testid="save-report-modal-submit-button"
    />
  </svelte:fragment>
</Modal>
