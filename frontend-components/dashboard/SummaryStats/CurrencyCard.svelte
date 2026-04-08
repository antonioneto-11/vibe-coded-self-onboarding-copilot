<script lang="ts">
  import type {TransactionTotal} from 'Components/dashboard/SummaryStats.svelte';
  import {show} from 'Store/summaryStatsStore';
  export let totalInvestments: TransactionTotal[] = [];
</script>

<div class="container">
  {#each totalInvestments as investment, index}
    <div class="item" class:visible={index > 1 && !$show}>
      <span class="sign">{investment.sign}</span><span class="value"
        >{investment.valueParsed}</span
      ><span class="currency">{investment.currency}</span>
    </div>
  {/each}
</div>

<div class="mobile-container">
  {#each totalInvestments as investment, index}
    <div class="item" class:visible={index > 0 && !$show}>
      <span class="sign">{investment.sign}</span><span class="value"
        >{investment.valueParsed}</span
      ><span class="currency">{investment.currency}</span>
    </div>
  {/each}
</div>

<style>
  .sign {
    font-style: normal;
    font-weight: normal;
    font-size: 18px;
    line-height: 25px;
    color: #2e2e2d;
  }
  .mobile-container {
    display: none;
  }
  .value {
    font-style: normal;
    font-weight: 600;
    font-size: 18px;
    line-height: 24px;
    color: #454443;
  }
  .currency {
    font-style: italic;
    font-weight: normal;
    font-size: 12px;
    line-height: 16px;
    color: #2e2e2d;
    margin-left: 2px;
  }
  .container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    grid-column-gap: 60px;
    grid-rows-gap: 4px;
  }
  .item {
    margin-left: -1rem;
  }
  .visible {
    display: none;
  }
  @media (max-width: 768px) {
    .mobile-container {
      display: grid;
      grid-template-columns: 1fr;
      grid-rows-gap: 0.25rem;
    }
    .container {
      display: none;
    }
    .item {
      margin-left: 0.375rem;
    }
  }
  @media (max-width: 400px) {
    .item {
      margin-left: 0.3rem;
    }
  }
</style>
