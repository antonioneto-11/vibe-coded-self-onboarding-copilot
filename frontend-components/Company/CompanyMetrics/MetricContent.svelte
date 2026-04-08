<script lang="ts">
  import type {CompanyMetric} from 'Store/engage/issuer/CompanyMetricsStore';
  import {metricsStore} from 'Store/engage/issuer/CompanyMetricsStore';
  import ConfirmationModal from 'Components/Common/Modal/Confirmation.svelte';
  import MetricForm from './MetricForm.svelte';
  import {metricValues} from 'Store/engage/issuer/CompanyMetricsStore';

  export let metric: CompanyMetric;
  let showConfirmationModal: boolean = false;

  let showEditForm: boolean = false;

  const message: string = 'Are you sure to delete this Metrics?';

  const showForm = () => {
    showEditForm = true;
  };

  const hideForm = () => {
    showEditForm = false;
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const updateMetric = async (event: Event, values: any) => {
    event.preventDefault();
    await metricsStore.updateMetric(metric, values);
    hideForm();
  };

  const deleteMetric = async () => {
    await metricsStore.deleteMetric(metric);
    showConfirmationModal = false;
  };

  const openConfirmationModal = () => {
    showConfirmationModal = true;
  };
</script>

<div class="metric">
  <div class="metric__header">
    <span class="metric__title">{metric.title}</span>
    <div class="metric__actions">
      <div on:click={showForm} on:keydown={showForm} role="button" tabindex="0">
        <i class="metric__icon fas fa-copy" />
      </div>
      <div
        on:click={openConfirmationModal}
        on:keydown={openConfirmationModal}
        role="button"
        tabindex="0"
      >
        <i class="metric__icon fas fa-trash-alt" />
      </div>
    </div>
  </div>
  {#if showEditForm}
    <MetricForm
      bind:metric
      formSubmit={updateMetric}
      {hideForm}
      isCreateForm={false}
      metricValues={$metricValues}
    />
  {/if}
</div>
<ConfirmationModal
  bind:show={showConfirmationModal}
  action={deleteMetric}
  {message}
/>

<style>
  .metric {
    background-color: #fff;
    background-clip: border-box;
    border: 0;
    box-shadow: 0px 1px 0.25rem rgba(0, 0, 0, 0.4);
    padding: 1rem 0.625rem;
    margin-bottom: 0.5rem;
    width: 100%;
  }

  .metric__title {
    font-weight: 600;
    font-size: 1.125rem;
    line-height: 1.5rem;
  }

  .metric__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    word-wrap: break-word;
    flex-wrap: wrap;
  }

  .metric__actions {
    display: flex;
  }

  .metric__icon {
    cursor: pointer;
    margin: 0 5px;
    color: #8c8c8c;
  }
</style>
