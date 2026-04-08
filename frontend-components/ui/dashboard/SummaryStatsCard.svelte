<script lang="ts">
  import {show} from 'Store/summaryStatsStore';
  export let title = '';
  export let amountOfTransactions: number;
  export let currencyAmount = 0;
  $: toggleButtonText = $show ? 'Hide' : `See all (${currencyAmount})`;
</script>

<div class="wrapper">
  <div class="title-wrapper">
    <h5 class="title">{title}</h5>
    <span
      on:click={show.toggle}
      on:keydown={show.toggle}
      role="button"
      tabindex="0"
      class="all-currencies"
      class:visible={currencyAmount < 3}>{toggleButtonText}</span
    >
  </div>
  <div class="value-wrapper">
    <span class="body" class:visible={!amountOfTransactions}><slot /></span>
  </div>
</div>

<style>
  .wrapper {
    padding: 10px 15px;
    background: rgba(240, 240, 240, 0.5);
    border: 1px solid #f0f0f0;
    box-shadow: 0px 0px 5px rgba(99, 131, 162, 0.15);
    border-radius: 10px;
  }
  .title-wrapper {
    display: flex;
  }
  .value-wrapper {
    min-height: 3rem;
  }
  .title {
    font-style: normal;
    font-weight: 600;
    font-size: 14px;
    line-height: 20px;
    color: #8c8b89;
  }

  .body {
    font-style: normal;
    font-weight: 600;
    font-size: 18px;
    line-height: 24px;
    color: #2e2e2d;
  }
  .visible {
    display: none;
  }
  .all-currencies {
    font-size: 12px;
    line-height: 20px;
    color: #8c8b89;
    cursor: pointer;
    margin-left: 8px;
  }

  @media (max-width: 768px) {
    .wrapper {
      padding: 0.625rem 0.475rem 0.875rem;
      background: rgba(240, 240, 240, 0.5);
      border: 0.0625rem solid #f0f0f0;
      box-shadow: 0rem 0rem 0.3125rem rgba(99, 131, 162, 0.15);
      border-radius: 0.625rem;
    }
    .title {
      font-style: normal;
      font-weight: 600;
      font-size: 0.75rem;
      line-height: 1.125rem;
      color: #8c8b89;
      margin-left: 0.375rem;
    }
    .all-currencies {
      font-size: 0.75rem;
      line-height: 1rem;
      color: #8c8b89;
      cursor: pointer;
      margin-left: 0.375rem;
    }
  }
  @media (max-width: 400px) {
    .title {
      font-style: normal;
      font-weight: 600;
      font-size: 0.67rem;
      line-height: 1.125rem;
      color: #8c8b89;
      margin-left: 0.3rem;
    }
    .all-currencies {
      font-size: 0.65rem;
      line-height: 1rem;
      color: #8c8b89;
      cursor: pointer;
      margin-left: 0.1875rem;
    }
  }
</style>
