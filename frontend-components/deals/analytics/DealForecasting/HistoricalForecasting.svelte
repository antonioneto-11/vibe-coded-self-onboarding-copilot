<script lang="ts">
  import type {ForecastingFormData} from 'Types/deals/analytics/dealForecasting';
  import {dollarFormatter} from 'Utility/formatters/currency';
  import {formatPercentage} from 'Utility/formatters/percentage';

  export let stats: ForecastingFormData;
</script>

<div class="stats-container flex flex-col gap-1">
  <div class="flex flex-row gap-2">
    <p class="whitespace-nowrap">
      CPPV: <span
        >{dollarFormatter(stats.cost_per_page_view_usd.toString())}</span
      >
    </p>
    <p class="whitespace-nowrap">
      Start: <span>{formatPercentage(stats.start_percentage)}%</span>
    </p>
    <p class="whitespace-nowrap">
      TOFU: <span>{formatPercentage(stats.tofu_percentage)}%</span>
    </p>
  </div>
  <div class="flex flex-row gap-2">
    <p class="whitespace-nowrap">
      Funded: <span>{formatPercentage(stats.funded_percentage)}%</span>
    </p>
    <p class="whitespace-nowrap">
      Avg Funding: <span
        >{dollarFormatter(stats.avg_funded_amount_usd.toString())}</span
      >
    </p>
  </div>
  <div class="flex flex-row gap-3">
    <p class="whitespace-nowrap">
      Budget: <span>{dollarFormatter(stats.total_budget_usd.toString())}</span>
    </p>
    <p class="whitespace-nowrap">
      Partnership: <span
        >{formatPercentage(stats.partnership_budget_percentage)}%</span
      >
    </p>
  </div>
</div>

<style lang="scss">
  .stats-container {
    & p {
      font-size: 12px;
      color: #667085;
    }

    & span {
      color: #344054;
      font-size: 14px;
      font-weight: 500;
      line-height: 20px;
    }
  }
</style>
