<script lang="ts">
  import {metric, metricValues} from 'Store/engage/issuer/CompanyMetricsStore';
  import type {CompanyMetricValue} from 'Store/engage/issuer/CompanyMetricsStore';
  import {metricsStore} from 'Store/engage/issuer/CompanyMetricsStore';
  import MetricsList from './MetricsContentList.svelte';
  import LocalAlert from '../../Common/LocalAlert.svelte';

  import MetricForm from './MetricForm.svelte';
  import {onMount} from 'svelte';

  export let message: string = '';
  let showNewForm: boolean = false;

  const showForm = () => {
    showNewForm = true;
  };

  onMount(async () => {
    metricsStore.getAllMetrics();
  });

  const hideForm = () => {
    showNewForm = false;
  };

  const resetMetricForm = () => {
    metric.set({
      id: null,
      company_id: null,
      title: '',
      values: [],
    });
  };

  const saveMetric = async (event: Event, values: CompanyMetricValue[]) => {
    event.preventDefault();
    metricValues.set(values);
    await metricsStore.saveMetric($metric, $metricValues);
    hideForm();
    resetMetricForm();
  };
</script>

<div class="container">
  <div class="create-form">
    <div class="head-container">
      <div class="message">{message}</div>
      <button class="btn col create-new-metric" on:click={showForm}>
        Create New Metric
      </button>
    </div>
    <div class="alert-container">
      <LocalAlert />
    </div>
    {#if showNewForm}
      <div data-testid="metrics-form">
        <MetricForm
          metric={$metric}
          formSubmit={saveMetric}
          {hideForm}
          isCreateForm={true}
          metricValues={$metricValues}
        />
      </div>
    {/if}
  </div>

  <MetricsList metrics={$metricsStore} />
  <div class="modal-footer" />
</div>

<style>
  .create-new-metric {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 0.5rem 1rem;
    width: 100%;
    height: 2.5rem;
    background: #2e9990;
    border-radius: 0.25rem;
    font-style: normal;
    font-weight: 500;
    font-size: 1rem;
    line-height: 1.5rem;
    color: #ffffff;
  }
  .create-form {
    padding: 0 1rem;
  }

  .head-container {
    padding-top: 1rem;
  }

  @media screen and (min-width: 400px) {
    .head-container {
      justify-content: space-between;
    }
  }

  .alert-container {
    padding-top: 1.5rem;
  }

  .message {
    font-size: calc(1.3rem + 0.6vw);
    font-weight: 700 !important;
    color: #857f7a !important;
  }
</style>
