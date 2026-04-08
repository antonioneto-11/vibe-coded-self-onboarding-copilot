<script lang="ts">
  import Icon from 'Catalyst/components/Icon/Icon.svelte';
  import Spinner from 'Components/Common/Spinner.svelte';
  import {
    dealMetricsStore,
    getDealMetrics,
  } from 'Store/progress/dealProgressMetricsStore';
  import {nDollarFormatter} from 'Utility/formatters/currencyShortener';

  export let dealId: string;
  export let label: string;
</script>

{#await getDealMetrics(dealId)}
  <Spinner />
{:then}
  <div class="thermometer-card">
    <div class="card-label component-font">
      <Icon density="default" name="trending_up" size="20dp" />
      {label}
    </div>
    <div class="progress-bar-container">
      <div class="progress-bar">
        <div
          class="progress-bar-fill component-font"
          role="meter"
          aria-label="Progress Bar"
          aria-valuemin="0"
          aria-valuemax={$dealMetricsStore.fundingGoal}
          aria-valuenow={$dealMetricsStore.totalAmountRaised}
          style={`width: ${$dealMetricsStore.percentageRaised}`}
        >
          <div class="progress-bar-fill-text">
            {nDollarFormatter($dealMetricsStore.totalAmountRaised, 2)}
          </div>
        </div>
      </div>
      <div class="goal-amount component-font">
        {nDollarFormatter($dealMetricsStore.fundingGoal, 2)}
      </div>
    </div>
  </div>
{/await}

<style lang="scss">
  .thermometer-card {
    padding: 2rem 3rem;
    border-radius: 1rem;
    background-color: var(--dm-bg-primary-color, var(--palettes-neutral-25));
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .component-font {
    font-family: var(--dm-font-family, Inter, sans-serif);
    font-weight: 600;
    color: var(--dm-text-primary-color, var(--palettes-neutral-925));
  }

  .card-label {
    font-size: 1rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .progress-bar-container {
    display: flex;
    gap: 1rem;
  }

  .progress-bar {
    width: 100%;
    height: 2.5rem;
    background-color: var(
      --dm-bg-secondary-color,
      var(--palettes-brand-color-100)
    );
    border-radius: 1.5rem;
  }

  .progress-bar-fill {
    height: 2.5rem;
    background-color: var(--dm-primary-color, var(--palettes-brand-color-400));
    border-radius: 1.5rem;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .progress-bar-fill-text {
    position: absolute;
    left: max(50%, 2rem);
    transform: translateX(-50%);
  }

  .goal-amount {
    display: inline-flex;
    align-items: center;
  }
</style>
