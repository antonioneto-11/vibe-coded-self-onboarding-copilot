<script lang="ts">
  const title = 'All Companies';
  export let companiesCount: number;
  const amount = `(${companiesCount})`;
  export let select: boolean;
  $: color = select ? '#2E9990' : '#454443';
</script>

<div data-testid="dashboard-all-companies-information" class="info-container">
  <span class="title" style="--color: {color}">{title}</span>
  <span class="companies-amount" class:none={select}>{amount} </span>
</div>

<style>
  .info-container {
    height: 1.5625rem;
    display: flex;
    align-items: center;
  }
  .title {
    font-style: normal;
    font-weight: 600;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: var(--color);
    white-space: nowrap;
    align-items: center;
    margin-right: 0.25rem;
  }
  .companies-amount {
    font-style: normal;
    font-weight: 500;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: #2e2e2d;
    opacity: 0.5;
  }
  .none {
    display: none;
  }
</style>
