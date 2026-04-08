<script lang="ts">
  import type {CompanyMetric} from 'Store/engage/issuer/CompanyMetricsStore';
  import Metric from './MetricContent.svelte';

  export let metrics: Array<CompanyMetric>;
</script>

<div>
  <div class="metrics">
    {#each metrics as metric}
      <Metric {metric} />
    {:else}
      <span class="notice">No Metrics created yet.</span>
    {/each}
  </div>
</div>

<style>
  .metrics {
    padding: 1rem;
    margin-bottom: 0.625rem;
    margin-top: 1rem;
  }
</style>
